# Job Tracker

A web app to organize a job search: save positions you're interested in, track every
application from wishlist to offer, schedule interviews, and see your progress on a dashboard.

**Live demo:** [sophie-job-tracker.vercel.app](https://sophie-job-tracker.vercel.app)

![Home page](docs/home.png)

![Dashboard](docs/dashboard.png)

| Applications | Application details |
| --- | --- |
| ![Applications list](docs/applications.png) | ![Application details](docs/application.png) |

![Kanban board](docs/board.png)

## Features

- **Home page:** introduces the app to visitors; logged-in users go straight to their dashboard
- **Accounts:** sign up, log in, log out and reset a forgotten password with Supabase Auth, or continue with Google; the app's pages are protected
- **Idle logout:** after an hour without activity in any tab the app asks "Are you still here?" and then logs out,
  unless you ticked "Remember me on this device"; an unfinished form is still there when you log back in
- **Applications:** add, edit and delete applications (company, position, status, location,
  salary, link, applied date, notes) with form validation
- **Search, filter and sort:** by company or position, by status, by date or name; filters live in the URL
- **Kanban board:** drag cards between Wishlist, Applied, Interview, Offer and Rejected,
  with optimistic updates (the card moves instantly and moves back if saving fails);
  on phones, one stage at a time with a status menu on each card
- **Interviews:** each application can have many interviews (type, date and time, notes),
  plus an "Upcoming interviews" list and links to add one to Google, Apple or Outlook calendars
- **Follow-up reminders:** jobs with no reply for 10 days show up on the dashboard until you follow up
- **Status history:** every status change is saved with its date; the dashboard shows how long jobs wait in each stage
- **Dashboard:** totals, response rate, applications per week, a route map of applications by status, next interview
- **CV upload:** attach a PDF or Word CV to each application, stored privately
- **Security:** Row Level Security on every table and on file storage, so users only ever see their own data;
  security headers in `vercel.json` limit what the page can load and stop other sites from framing it
- **Demo account:** one click on the home or login page opens a sample account for visitors, reset nightly
- **English and Georgian**, with a switch in the header
- **Your data:** delete your account with everything in it, and read what is stored on the privacy page
- **Light and dark mode** with a toggle in the header (light by default, remembered per browser) and a responsive layout for phones
- **Motion:** sections rise in while you scroll and the route line draws itself, in plain CSS; switched off when the system asks for reduced motion

## Tech stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/) (JavaScript)
- [React Router](https://reactrouter.com/) for pages
- [Supabase](https://supabase.com/): Postgres, Auth, Storage, Row Level Security
- [react-hook-form](https://react-hook-form.com/) for forms and validation
- [dnd-kit](https://dndkit.com/) for drag and drop
- [Recharts](https://recharts.org/) for charts
- [Tailwind CSS v4](https://tailwindcss.com/) for styling, with light and dark themes
- [Barlow Semi Condensed](https://github.com/jpt/barlow) and [Noto Sans Georgian](https://github.com/notofonts/georgian)
  fonts (SIL Open Font License), served from `src/assets/fonts`

## Run it locally

1. Clone the repo and install packages:
   ```bash
   npm install
   ```
2. Create a free project on [supabase.com](https://supabase.com/).
3. In Supabase → **SQL Editor**, run [`supabase/schema.sql`](supabase/schema.sql),
   then [`supabase/history-and-account.sql`](supabase/history-and-account.sql).
4. Copy `.env.example` to `.env` and fill in your project's URL and **anon** key
   (Supabase → Project Settings → API).
5. Start the dev server:
   ```bash
   npm run dev
   ```
   and open http://localhost:5173.

## Google sign-in

1. In [Google Cloud](https://console.cloud.google.com/auth/clients), create an OAuth client of type **Web application**.
   Add `https://<project-ref>.supabase.co/auth/v1/callback` as an **Authorized redirect URI**.
2. In Supabase → Authentication → Sign In / Providers → **Google**, turn it on and paste the client ID and client secret.
   The secret stays in Supabase; it never goes in this repo or in `.env`.
3. On Google's **Audience** page, publish the app so anyone with a Google account can sign in.

Google sends people back to `/login`, so your site's URL must be in Supabase's **Redirect URLs**.

## Demo account

Anyone can try the app without signing up: the home and login pages have an **Explore the demo** button
that logs in to `demo@jobtracker.dev` (password `try-the-demo-2026`). That account is filled with
sample applications in every status, past and upcoming interviews, and a few weeks of activity,
and a banner tells visitors that changes reset every night.

To set it up in a Supabase project, run [`supabase/demo-data.sql`](supabase/demo-data.sql) in
Supabase → **SQL Editor**. It creates `private.reset_demo_data()`, which creates the demo user if it
doesn't exist yet (already confirmed, so no email is sent), sets the demo password, deletes the demo
account's applications and interviews and inserts fresh sample data. The script runs it once and
schedules it with `pg_cron` every night at 03:00 UTC. Visitors can't call it, because the `private`
schema isn't exposed to the API.

CV upload is turned off for the demo account, because anyone can log in to it. The app hides the CV section,
and the script marks the demo user with `demo: true` in its app metadata (which users can't edit) and adds
storage policies that refuse uploads from it.

To reset the demo by hand, run `select private.reset_demo_data();` in the SQL Editor.

## Database security

[`supabase/security.sql`](supabase/security.sql) brings an existing database in line with the rules in `schema.sql`:
it replaces the policies on `applications` and `interviews`, sets up the private `documents` bucket and lists
every policy at the end. It is safe to run more than once.

If you deploy with your own Supabase project, change its address in the `Content-Security-Policy` in `vercel.json`.

## Tests

```bash
npm test
```

The tests use Node's built-in test runner, so there is nothing extra to install. GitHub Actions runs lint,
tests and build on every pull request.

`npm run test:db` checks who can see and change what: it builds a throwaway database from the files in `supabase/`,
signs in as two users and has one try to read, change and delete the other's data. It needs Postgres on your computer
(`TEST_DATABASE_URL` sets its address) and refuses any other host. GitHub Actions runs it on every pull request.

## Project structure

```
src/
├── lib/          Supabase client
├── context/      AuthContext (logged-in user and session)
├── hooks/        Data hooks: all Supabase calls live here
├── components/   Reusable UI pieces
├── pages/        One file per route
├── i18n/         Texts in English and Georgian
└── utils/        Plain helpers (statuses, dates, stats)
tests/            Tests for the helpers and translations
supabase/         SQL for the database and storage
```

## Deploy

The app is a static site, deployed on [Vercel](https://vercel.com/):
add `VITE_SUPABASE_URL` and `VITE_SUPABASE_KEY` as environment variables in the Vercel project,
then set Supabase → Authentication → URL Configuration → **Site URL** to the Vercel URL,
and add `<your URL>/**` to **Redirect URLs** so password reset links can open `/reset-password`.
Supabase's built-in email service only delivers to members of your Supabase organization, 2 emails an hour.
To send password reset emails to real users, set up custom SMTP under Authentication → Emails.
`vercel.json` sends every route to `index.html` so links like `/applications/12` work on refresh.
