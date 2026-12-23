create extension if not exists pgcrypto with schema extensions;
create extension if not exists pg_cron;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create or replace function private.reset_demo_data()
returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  demo_user uuid;
  pixel bigint;
  brightline bigint;
  northwind bigint;
  lumen bigint;
  kiwi bigint;
begin
  select id into demo_user from auth.users where email = 'demo@jobtracker.dev';
  if demo_user is null then
    demo_user := gen_random_uuid();

    insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
                            raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
                            confirmation_token, recovery_token, email_change, email_change_token_new,
                            email_change_token_current, phone_change, phone_change_token, reauthentication_token)
    values ('00000000-0000-0000-0000-000000000000', demo_user, 'authenticated', 'authenticated',
            'demo@jobtracker.dev', '', now(),
            '{"provider": "email", "providers": ["email"]}', '{}', now(), now(), '', '', '', '', '', '', '', '');

    insert into auth.identities (id, user_id, provider_id, identity_data, provider, created_at, updated_at)
    values (gen_random_uuid(), demo_user, demo_user::text,
            jsonb_build_object('sub', demo_user::text, 'email', 'demo@jobtracker.dev', 'email_verified', true),
            'email', now(), now());
  end if;

  update auth.users
  set encrypted_password = crypt('try-the-demo-2026', gen_salt('bf')),
      email_confirmed_at = coalesce(email_confirmed_at, now()),
      raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"demo": true}'::jsonb,
      updated_at = now()
  where id = demo_user;

  delete from applications where user_id = demo_user;

  insert into applications (user_id, company, position, status, location, salary, job_url, applied_at, notes, created_at)
  values (demo_user, 'Pixel Studio', 'Frontend Developer', 'interview', 'Prague, hybrid', '€55–65k',
          'https://example.com/jobs/frontend', current_date - 12,
          'Referred by a former colleague. Second round is a live coding session in React, so practise hooks and state management.',
          now() - interval '14 days')
  returning id into pixel;

  insert into applications (user_id, company, position, status, location, salary, applied_at, notes, created_at)
  values (demo_user, 'Brightline', 'Junior React Developer', 'interview', 'Remote', '€45k', current_date - 18,
          'Small product team building a booking tool. They liked the Kanban board in my portfolio.',
          now() - interval '18 days')
  returning id into brightline;

  insert into applications (user_id, company, position, status, location, salary, job_url, applied_at, created_at)
  values (demo_user, 'Northwind Bank', 'React Engineer', 'applied', 'Remote', '€60k',
          'https://example.com/jobs/react', current_date - 5, now() - interval '6 days')
  returning id into northwind;

  insert into applications (user_id, company, position, status, location, salary, applied_at, notes, created_at)
  values (demo_user, 'Lumen Health', 'UI Engineer', 'offer', 'Berlin', '€58k + relocation', current_date - 40,
          'Offer received! Reply by Friday. Ask about the learning budget and remote days.',
          now() - interval '41 days')
  returning id into lumen;

  insert into applications (user_id, company, position, status, location, applied_at, created_at)
  values (demo_user, 'Fjord Analytics', 'JavaScript Developer', 'applied', 'Vienna', current_date - 9, now() - interval '9 days');

  insert into applications (user_id, company, position, status, location, applied_at, notes, created_at)
  values (demo_user, 'Kiwi Travel', 'Junior Web Developer', 'rejected', 'Brno', current_date - 30,
          'Rejected after the take-home task. Feedback: add tests and a README next time.', now() - interval '31 days')
  returning id into kiwi;

  insert into applications (user_id, company, position, status, location, salary, job_url, applied_at, notes, created_at) values
    (demo_user, 'Atlas Logistics', 'Web Developer', 'applied', 'Berlin', null, null, current_date - 21, null, now() - interval '21 days'),
    (demo_user, 'Copperleaf', 'Frontend Engineer (Vue/React)', 'applied', 'Amsterdam, hybrid', '€52k', null, current_date - 3, null, now() - interval '3 days'),
    (demo_user, 'Sunbeam Energy', 'Junior Frontend Developer', 'rejected', 'Remote', null, null, current_date - 34,
     'Position was filled internally.', now() - interval '35 days'),
    (demo_user, 'Mosaic Learning', 'React Developer', 'interview', 'Remote', '€50k', null, current_date - 25,
     'Edtech startup. Behavioural round went well.', now() - interval '26 days'),
    (demo_user, 'Harbor Labs', 'Software Engineer, Web', 'applied', 'Copenhagen', 'DKK 480k', null, current_date - 15, null, now() - interval '15 days'),
    (demo_user, 'Orbit Games', 'Frontend Developer (Games UI)', 'wishlist', 'Remote', null, 'https://example.com/jobs/games-ui', null,
     'Opens again in January. Polish the portfolio first.', now() - interval '2 days'),
    (demo_user, 'Tandem Bikes', 'Web Developer', 'wishlist', 'Prague', null, null, null, null, now() - interval '1 day');

  insert into interviews (user_id, application_id, type, scheduled_at, notes) values
    (demo_user, pixel, 'phone_screen', now() - interval '6 days', 'HR call, 30 minutes. Went well.'),
    (demo_user, pixel, 'technical', date_trunc('hour', now()) + interval '2 days 10 hours', 'Live coding, 90 minutes.'),
    (demo_user, brightline, 'phone_screen', now() - interval '10 days', null),
    (demo_user, brightline, 'behavioral', date_trunc('hour', now()) + interval '5 days 3 hours', 'Meet the team lead.'),
    (demo_user, northwind, 'phone_screen', date_trunc('hour', now()) + interval '8 days 1 hour', 'Recruiter intro call.'),
    (demo_user, lumen, 'technical', now() - interval '30 days', 'Take-home review.'),
    (demo_user, lumen, 'final', now() - interval '20 days', 'Onsite with the CTO.'),
    (demo_user, kiwi, 'technical', now() - interval '24 days', 'Take-home task.');

  delete from status_changes where user_id = demo_user;

  insert into status_changes (user_id, application_id, from_status, to_status, changed_at)
  select demo_user, applications.id, steps.from_status::application_status, steps.to_status::application_status,
         now() - make_interval(days => steps.days_ago)
  from (values
    ('Pixel Studio', null, 'wishlist', 14),
    ('Pixel Studio', 'wishlist', 'applied', 12),
    ('Pixel Studio', 'applied', 'interview', 7),
    ('Brightline', null, 'applied', 18),
    ('Brightline', 'applied', 'interview', 11),
    ('Northwind Bank', null, 'wishlist', 6),
    ('Northwind Bank', 'wishlist', 'applied', 5),
    ('Lumen Health', null, 'applied', 40),
    ('Lumen Health', 'applied', 'interview', 32),
    ('Lumen Health', 'interview', 'offer', 14),
    ('Fjord Analytics', null, 'applied', 9),
    ('Kiwi Travel', null, 'applied', 30),
    ('Kiwi Travel', 'applied', 'interview', 26),
    ('Kiwi Travel', 'interview', 'rejected', 19),
    ('Atlas Logistics', null, 'applied', 21),
    ('Copperleaf', null, 'applied', 3),
    ('Sunbeam Energy', null, 'wishlist', 35),
    ('Sunbeam Energy', 'wishlist', 'applied', 34),
    ('Sunbeam Energy', 'applied', 'rejected', 20),
    ('Mosaic Learning', null, 'applied', 25),
    ('Mosaic Learning', 'applied', 'interview', 15),
    ('Harbor Labs', null, 'applied', 15),
    ('Orbit Games', null, 'wishlist', 2),
    ('Tandem Bikes', null, 'wishlist', 1)
  ) as steps (company, from_status, to_status, days_ago)
  join applications on applications.user_id = demo_user and applications.company = steps.company
  order by steps.days_ago desc;
end $$;

revoke all on function private.reset_demo_data() from public, anon, authenticated;

select private.reset_demo_data();

drop policy if exists "Demo account can't upload documents" on storage.objects;
create policy "Demo account can't upload documents"
  on storage.objects as restrictive for insert to authenticated
  with check (coalesce(auth.jwt() -> 'app_metadata' ->> 'demo', 'false') <> 'true');

drop policy if exists "Demo account can't replace documents" on storage.objects;
create policy "Demo account can't replace documents"
  on storage.objects as restrictive for update to authenticated
  using (coalesce(auth.jwt() -> 'app_metadata' ->> 'demo', 'false') <> 'true');

select cron.unschedule(jobid) from cron.job where jobname = 'reset-demo-data';
select cron.schedule('reset-demo-data', '0 3 * * *', 'select private.reset_demo_data()');
