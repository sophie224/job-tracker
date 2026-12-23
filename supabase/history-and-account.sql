create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

alter table public.applications add column if not exists followed_up_at date;

create table if not exists public.status_changes (
  id              bigint generated always as identity primary key,
  user_id         uuid not null default auth.uid() references auth.users on delete cascade,
  application_id  bigint not null references public.applications on delete cascade,
  from_status     public.application_status,
  to_status       public.application_status not null,
  changed_at      timestamptz not null default now(),
  created_at      timestamptz default now()
);

create index if not exists status_changes_application_id_idx on public.status_changes (application_id);
create index if not exists status_changes_user_changed_idx on public.status_changes (user_id, changed_at);
alter table public.status_changes enable row level security;

drop policy if exists "Users read their own status changes" on public.status_changes;
create policy "Users read their own status changes"
  on public.status_changes for select to authenticated
  using (auth.uid() = user_id);

revoke all on public.status_changes from anon, authenticated;
grant select on public.status_changes to authenticated;

create or replace function private.log_status_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  happened_at timestamptz := now();
begin
  if tg_op = 'INSERT' and new.status = 'applied' and new.applied_at < current_date then
    happened_at := (new.applied_at + time '12:00') at time zone 'UTC';
  end if;

  insert into public.status_changes (user_id, application_id, from_status, to_status, changed_at)
  values (new.user_id, new.id, case when tg_op = 'UPDATE' then old.status end, new.status, happened_at);

  return null;
end $$;

revoke all on function private.log_status_change() from public, anon, authenticated;

drop trigger if exists log_new_application on public.applications;
create trigger log_new_application
  after insert on public.applications
  for each row execute function private.log_status_change();

drop trigger if exists log_status_change on public.applications;
create trigger log_status_change
  after update of status on public.applications
  for each row when (old.status is distinct from new.status)
  execute function private.log_status_change();

insert into public.status_changes (user_id, application_id, to_status, changed_at)
select user_id, id, status,
       case when status = 'applied' and applied_at is not null
            then (applied_at + time '12:00') at time zone 'UTC'
            else created_at end
from public.applications
where (status = 'wishlist' or (status = 'applied' and applied_at is not null))
  and not exists (select 1 from public.status_changes where application_id = applications.id);

create or replace function public.delete_own_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
begin
  if current_user_id is null then
    raise exception 'Not signed in';
  end if;

  if exists (
    select 1 from auth.users
    where id = current_user_id
      and (email = 'demo@jobtracker.dev' or raw_app_meta_data ->> 'demo' = 'true')
  ) then
    raise exception 'The demo account can''t be deleted';
  end if;

  delete from auth.users where id = current_user_id;
end $$;

revoke all on function public.delete_own_account() from public, anon;
grant execute on function public.delete_own_account() to authenticated;
