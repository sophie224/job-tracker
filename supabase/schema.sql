create type application_status as enum ('wishlist', 'applied', 'interview', 'offer', 'rejected');

create table applications (
  id          bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references auth.users on delete cascade,
  company     text not null,
  position    text not null,
  status      application_status not null default 'wishlist',
  location    text,
  salary      text,
  job_url     text,
  notes       text,
  applied_at  date,
  cv_path     text,
  created_at  timestamptz default now()
);

create index applications_user_id_idx on applications (user_id);
alter table applications enable row level security;

create policy "Users manage their own applications"
  on applications for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create type interview_type as enum ('phone_screen', 'technical', 'behavioral', 'onsite', 'final', 'other');

create table interviews (
  id              bigint generated always as identity primary key,
  user_id         uuid not null default auth.uid() references auth.users on delete cascade,
  application_id  bigint not null references applications on delete cascade,
  type            interview_type not null default 'phone_screen',
  scheduled_at    timestamptz not null,
  notes           text,
  created_at      timestamptz default now()
);

create index interviews_application_id_idx on interviews (application_id);
create index interviews_user_scheduled_idx on interviews (user_id, scheduled_at);
alter table interviews enable row level security;

create policy "Users manage their own interviews"
  on interviews for all to authenticated
  using (auth.uid() = user_id)
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from applications
      where applications.id = interviews.application_id
        and applications.user_id = auth.uid()
    )
  );

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('documents', 'documents', false, 5242880, array[
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
]);

create policy "Users read their own documents"
  on storage.objects for select to authenticated
  using (bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Users upload to their own folder"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Users update their own documents"
  on storage.objects for update to authenticated
  using (bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Users delete their own documents"
  on storage.objects for delete to authenticated
  using (bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text);
