import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const SERVER = process.env.TEST_DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/postgres'
const NAME = 'job_tracker_test'
const SQL_FILES = ['schema.sql', 'history-and-account.sql', 'demo-data.sql', 'security.sql']

if (!['localhost', '127.0.0.1'].includes(new URL(SERVER).hostname)) {
  throw new Error('Database tests only run on a local Postgres, never on the live database')
}

function psql(url, sql) {
  const result = spawnSync('psql', [url, '-qAtX', '-v', 'ON_ERROR_STOP=1', '-v', 'VERBOSITY=verbose'], {
    input: sql,
    encoding: 'utf8',
  })
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error(result.stderr)
  return result.stdout.trim()
}

function testUrl() {
  const url = new URL(SERVER)
  url.pathname = `/${NAME}`
  return url.href
}

function readSql(path) {
  return readFileSync(new URL(path, import.meta.url), 'utf8').replace(/^create extension.*pg_cron;$/m, '')
}

export function createDatabase() {
  psql(SERVER, `drop database if exists ${NAME};\ncreate database ${NAME};`)
  psql(testUrl(), readSql('./supabase-stub.sql'))
  for (const file of SQL_FILES) psql(testUrl(), readSql(`../../supabase/${file}`))
}

export function asAdmin(sql) {
  return psql(testUrl(), sql)
}

export function asVisitor(sql) {
  return psql(testUrl(), `begin;\nset local role anon;\n${sql};\ncommit;`)
}

export function asUser(id, sql, appMetadata = {}) {
  const claims = JSON.stringify({ sub: id, app_metadata: appMetadata })
  return psql(
    testUrl(),
    `begin;\nset local role authenticated;\nset local request.jwt.claims = '${claims}';\n${sql};\ncommit;`,
  )
}

export const RLS_ERROR = /42501.*row-level security/
export const NO_PERMISSION = /42501.*permission denied/
