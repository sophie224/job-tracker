import assert from 'node:assert/strict'
import { before, beforeEach, test } from 'node:test'
import { NO_PERMISSION, RLS_ERROR, asAdmin, asUser, asVisitor, createDatabase } from './testDatabase.js'

const ANA = 'aaaaaaaa-0000-0000-0000-000000000000'
const BEKA = 'bbbbbbbb-0000-0000-0000-000000000000'
let anaJob
let bekaJob

function addJob(user, company) {
  return asUser(user, `insert into applications (company, position, status) values ('${company}', 'Developer', 'applied') returning id`)
}

function addInterview(user, job) {
  return asUser(user, `insert into interviews (application_id, scheduled_at) values (${job}, now())`)
}

function addFile(user, folder, appMetadata) {
  return asUser(user, `insert into storage.objects (bucket_id, name) values ('documents', '${folder}/1/cv.pdf')`, appMetadata)
}

function demoUser() {
  return asAdmin("select id from auth.users where email = 'demo@jobtracker.dev'")
}

before(createDatabase)

beforeEach(() => {
  asAdmin(`
    delete from storage.objects;
    delete from auth.users where id in ('${ANA}', '${BEKA}');
    insert into auth.users (id, email) values ('${ANA}', 'ana@example.com'), ('${BEKA}', 'beka@example.com');
  `)
  anaJob = addJob(ANA, 'Ana Ltd')
  bekaJob = addJob(BEKA, 'Beka Ltd')
  addInterview(ANA, anaJob)
  addFile(ANA, ANA)
})

test('a user sees their own application, interview, history and CV', () => {
  assert.equal(asUser(ANA, 'select company from applications'), 'Ana Ltd')
  assert.equal(asUser(ANA, 'select count(*) from interviews'), '1')
  assert.equal(asUser(ANA, 'select to_status from status_changes'), 'applied')
  assert.equal(asUser(ANA, 'select name from storage.objects'), `${ANA}/1/cv.pdf`)
})

test("a user can't read another user's data", () => {
  assert.equal(asUser(BEKA, 'select company from applications'), 'Beka Ltd')
  assert.equal(asUser(BEKA, 'select count(*) from interviews'), '0')
  assert.equal(asUser(BEKA, `select count(*) from status_changes where application_id = ${anaJob}`), '0')
  assert.equal(asUser(BEKA, 'select count(*) from storage.objects'), '0')
})

test("a user can't change another user's data", () => {
  asUser(BEKA, `update applications set notes = 'changed' where id = ${anaJob}`)
  asUser(BEKA, "update interviews set notes = 'changed'")
  asUser(BEKA, "update storage.objects set name = 'changed'")
  assert.equal(asAdmin(`select count(*) from applications where id = ${anaJob} and notes is null`), '1')
  assert.equal(asAdmin(`select count(*) from interviews where application_id = ${anaJob} and notes is null`), '1')
  assert.equal(asAdmin('select name from storage.objects'), `${ANA}/1/cv.pdf`)
})

test("a user can't delete another user's data", () => {
  asUser(BEKA, `delete from applications where id = ${anaJob}`)
  asUser(BEKA, 'delete from interviews')
  asUser(BEKA, 'delete from storage.objects')
  assert.equal(asAdmin(`select count(*) from applications where id = ${anaJob}`), '1')
  assert.equal(asAdmin(`select count(*) from interviews where application_id = ${anaJob}`), '1')
  assert.equal(asAdmin('select count(*) from storage.objects'), '1')
})

test("a user can't create an application for someone else or give theirs away", () => {
  assert.throws(
    () => asUser(BEKA, `insert into applications (user_id, company, position) values ('${ANA}', 'X', 'Y')`),
    RLS_ERROR,
  )
  assert.throws(() => asUser(BEKA, `update applications set user_id = '${ANA}' where id = ${bekaJob}`), RLS_ERROR)
})

test("a user can't attach an interview to someone else's application", () => {
  assert.throws(() => addInterview(BEKA, anaJob), RLS_ERROR)
  addInterview(BEKA, bekaJob)
  assert.throws(() => asUser(BEKA, `update interviews set application_id = ${anaJob}`), RLS_ERROR)
})

test("a user can't upload to someone else's folder", () => {
  assert.throws(() => addFile(BEKA, ANA), RLS_ERROR)
})

test('status history is written by the database, not by users', () => {
  asUser(ANA, `update applications set status = 'offer' where id = ${anaJob}`)
  assert.equal(asUser(ANA, 'select to_status from status_changes order by id desc limit 1'), 'offer')
  assert.throws(
    () => asUser(ANA, `insert into status_changes (user_id, application_id, to_status) values ('${ANA}', ${anaJob}, 'offer')`),
    NO_PERMISSION,
  )
})

test("a visitor who isn't signed in can't read or delete anything", () => {
  for (const table of ['applications', 'interviews', 'status_changes']) {
    assert.throws(() => asVisitor(`select * from ${table}`), NO_PERMISSION)
  }
  assert.equal(asVisitor('select count(*) from storage.objects'), '0')
  assert.throws(() => asVisitor('select delete_own_account()'), NO_PERMISSION)
})

test("deleting an account removes its data and nobody else's", () => {
  asUser(BEKA, 'select delete_own_account()')
  assert.equal(asAdmin(`select count(*) from auth.users where id = '${BEKA}'`), '0')
  assert.equal(asAdmin(`select count(*) from applications where user_id = '${BEKA}'`), '0')
  assert.equal(asAdmin(`select count(*) from status_changes where user_id = '${BEKA}'`), '0')
  assert.equal(asAdmin(`select count(*) from applications where user_id = '${ANA}'`), '1')
})

test("the demo account can't upload a CV or delete itself", () => {
  const demo = demoUser()
  assert.throws(() => addFile(demo, demo, { demo: true }), RLS_ERROR)
  assert.throws(() => asUser(demo, 'select delete_own_account()'), /demo account can't be deleted/)
})

test("users can't call the demo reset", () => {
  assert.throws(() => asUser(ANA, 'select private.reset_demo_data()'), NO_PERMISSION)
})

test('every public table has row level security', () => {
  const unprotected = asAdmin(`
    select relname from pg_class
    where relnamespace = 'public'::regnamespace and relkind = 'r' and not relrowsecurity
  `)
  assert.equal(unprotected, '')
})

test('the documents bucket is private', () => {
  assert.equal(asAdmin("select public from storage.buckets where id = 'documents'"), 'f')
})
