# Job Tracker — Project Rules

## About the project
A job application tracker. Users sign up, log in, and manage their job
applications (company, position, status, notes). Learning project to practice
React + Supabase.

## Tech stack
- React 19 + Vite (JavaScript, not TypeScript)
- Supabase: Postgres database, Auth, Storage
- React Router for pages
- Tailwind CSS v4 (via `@tailwindcss/vite`) for all styling. No separate .css files
  per component; style with utility classes in JSX
- Theme colors and a few shared utilities (`shell`, `headline`, `section-title`,
  `btn-primary`, `btn-secondary`, `btn-band`, `btn-ink`, `btn-lg`, `field`, `input`,
  `notice-error`, `text-link`) live in `src/index.css`; the font files are in
  `src/assets/fonts` and declared in `src/fonts.css`
- Look: dark navy `Band` sections with light content below, one color per status on the
  route line, paper-colored objects (calendar, CV), red only for actions. No gradients or glows
- Motion: wrap a section in `Reveal` to make it rise in on scroll; page headers use
  `animate-rise`, the route uses `animate-draw` and `animate-pop` (defined in `src/index.css`)
- `/` is the public home page; the logged-in pages start at `/dashboard`
- Status colors come from `src/utils/statusStyles.js` (write full class names there
  so Tailwind can find them)

## Folder structure
- `src/lib/` — supabaseClient.js only
- `src/context/` — React context (AuthContext)
- `src/hooks/` — custom hooks for data (useApplications, useInterviews)
- `src/components/` — reusable UI pieces
- `src/pages/` — one file per route
- `src/utils/` — plain helper functions and constants (no React, no Supabase)

## Code style
- Function components and hooks only, no class components
- One component per file, file name = component name (PascalCase)
- Use `async/await`, not `.then()` chains
- Keep components under ~150 lines; split if bigger
- Supabase calls go in custom hooks, NOT directly inside page components
- Always handle `loading`, `error`, and empty states in the UI

## Supabase rules
- Import the client only from `src/lib/supabaseClient.js`
- Always destructure and check `error`: `const { data, error } = await ...`
- Every table must have RLS enabled with a policy using `auth.uid() = user_id`
- NEVER use the secret / service_role key in frontend code
- Env variables must start with `VITE_` and live in `.env` (never commit it)
- When changing the database, give me the SQL to run in the SQL Editor

## Database
- `applications`: id (bigint identity), user_id (uuid, default auth.uid(),
  → auth.users on delete cascade), company (text, required), position (text,
  required), status (application_status, default 'wishlist'), location (text),
  salary (text), job_url (text), notes (text), applied_at (date), cv_path
  (text, path in the documents bucket), created_at (timestamptz, default now())
  - RLS on; policy "Users manage their own applications": auth.uid() = user_id
  - index on user_id
- `application_status` is an enum: wishlist | applied | interview | offer | rejected
- `interviews`: id (bigint identity), user_id (uuid, default auth.uid(),
  → auth.users on delete cascade), application_id (bigint, required,
  → applications on delete cascade), type (interview_type, default
  'phone_screen'), scheduled_at (timestamptz, required), notes (text),
  created_at (timestamptz, default now())
  - RLS on; policy "Users manage their own interviews": auth.uid() = user_id,
    and on insert/update the application must also belong to the user
  - indexes on application_id and (user_id, scheduled_at)
- `interview_type` is an enum: phone_screen | technical | behavioral | onsite | final | other
- Storage bucket `documents` (private, 5 MB, PDF/Word). Files live at
  `<user_id>/<application_id>/<timestamp>-<name>`; policies allow access only when
  the first folder is `auth.uid()`, and the demo account (app metadata `demo: true`,
  set in `supabase/demo-data.sql`) can't upload
- Full SQL lives in `supabase/schema.sql` (and `supabase/storage.sql` for Phase 9)

## How to help me (I'm learning)
- Explain new concepts briefly before or after writing code
- Make small changes step by step, not the whole app at once
- Tell me which file to create or edit and where
- If there's a better way, show it and explain why
- Don't install new npm packages without asking me first

## Commands
- `npm run dev` — start dev server (localhost:5173)
- `npm run build` — production build
- `npm run lint` — check code