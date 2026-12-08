-- Fills the demo account with sample applications and interviews.
-- 1. Sign up in the app with the demo email first.
-- 2. Change the email below if you used a different one.
-- 3. Run this in Supabase → SQL Editor. Running it again replaces the demo data.

do $$
declare
  demo_user uuid;
  pixel bigint;
  brightline bigint;
  northwind bigint;
begin
  select id into demo_user from auth.users where email = 'demo@jobtracker.dev';
  if demo_user is null then
    raise exception 'Sign up with demo@jobtracker.dev in the app first';
  end if;

  delete from applications where user_id = demo_user;

  insert into applications (user_id, company, position, status, location, salary, job_url, applied_at, notes, created_at)
  values (demo_user, 'Pixel Studio', 'Frontend Developer', 'interview', 'Prague, hybrid', '€55–65k',
          'https://example.com/jobs/frontend', current_date - 12,
          'Referred by a former colleague. Second round is a live coding session in React.', now() - interval '14 days')
  returning id into pixel;

  insert into applications (user_id, company, position, status, location, salary, applied_at, created_at)
  values (demo_user, 'Brightline', 'Junior React Developer', 'interview', 'Remote', '€45k', current_date - 18, now() - interval '18 days')
  returning id into brightline;

  insert into applications (user_id, company, position, status, location, salary, job_url, applied_at, created_at)
  values (demo_user, 'Northwind Bank', 'React Engineer', 'applied', 'Remote', '€60k', 'https://example.com/jobs/react', current_date - 5, now() - interval '6 days')
  returning id into northwind;

  insert into applications (user_id, company, position, status, location, applied_at, created_at) values
    (demo_user, 'Fjord Analytics', 'JavaScript Developer', 'applied', 'Vienna', current_date - 9, now() - interval '9 days'),
    (demo_user, 'Atlas Logistics', 'Web Developer', 'applied', 'Berlin', current_date - 21, now() - interval '21 days'),
    (demo_user, 'Kiwi Travel', 'Junior Web Developer', 'rejected', 'Brno', current_date - 30, now() - interval '31 days'),
    (demo_user, 'Lumen Health', 'UI Engineer', 'offer', 'Berlin', current_date - 40, now() - interval '41 days'),
    (demo_user, 'Orbit Games', 'Frontend Developer (Games UI)', 'wishlist', 'Remote', null, now() - interval '2 days');

  insert into interviews (user_id, application_id, type, scheduled_at, notes) values
    (demo_user, pixel, 'phone_screen', now() - interval '6 days', 'HR call, 30 minutes.'),
    (demo_user, pixel, 'technical', date_trunc('hour', now()) + interval '2 days 10 hours', 'Live coding, 90 minutes.'),
    (demo_user, brightline, 'behavioral', date_trunc('hour', now()) + interval '5 days 3 hours', null),
    (demo_user, northwind, 'phone_screen', date_trunc('hour', now()) + interval '8 days 1 hour', 'Recruiter intro call.');
end $$;
