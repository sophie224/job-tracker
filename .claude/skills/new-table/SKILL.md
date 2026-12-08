---
name: new-table
description: Use when creating a new Supabase/Postgres table or changing the database schema for this project.
---

When I need a new table:

1. Ask me what the table is for and which columns I need (if not clear).
2. Write the SQL with:
   - `id bigint generated always as identity primary key`
   - `user_id uuid not null default auth.uid() references auth.users on delete cascade`
   - `created_at timestamptz default now()`
   - foreign keys with `on delete cascade` where it makes sense
3. ALWAYS add:
   - `alter table <name> enable row level security;`
   - a policy: `for all using (auth.uid() = user_id) with check (auth.uid() = user_id)`
4. Tell me to run it in Supabase → SQL Editor.
5. Update the "Database" section of CLAUDE.md with the new table.
6. Explain each new SQL concept in 1–2 sentences.
