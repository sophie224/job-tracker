# Job Tracker

A web app to organize a job search: save positions you're interested in, track every
application from wishlist to offer, schedule interviews, and see your progress on a dashboard.

**Live demo:** [sophie-job-tracker.vercel.app](https://sophie-job-tracker.vercel.app)

![Dashboard](docs/dashboard.png)

| Applications | Application details |
| --- | --- |
| ![Applications list](docs/applications.png) | ![Application details](docs/application.png) |

![Kanban board](docs/board.png)

## Features

- **Accounts:** sign up, log in and log out with Supabase Auth; all pages except login are protected
- **Applications:** add, edit and delete applications (company, position, status, location,
  salary, link, applied date, notes) with form validation
- **Search, filter and sort:** by company or position, by status, by date or name; filters live in the URL
- **Kanban board:** drag cards between Wishlist, Applied, Interview, Offer and Rejected,
  with optimistic updates (the card moves instantly and moves back if saving fails)
- **Interviews:** each application can have many interviews (type, date and time, notes),
  plus an "Upcoming interviews" list
- **Dashboard:** totals, response rate, applications per week, applications by status, next interview
- **CV upload:** attach a PDF or Word CV to each application, stored privately
- **Security:** Row Level Security on every table and on file storage, so users only ever see their own data
- **Light and dark mode** with a toggle in the sidebar (light by default, remembered per browser) and a responsive layout for phones

## Tech stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/) (JavaScript)
- [React Router](https://reactrouter.com/) for pages
- [Supabase](https://supabase.com/): Postgres, Auth, Storage, Row Level Security
- [react-hook-form](https://react-hook-form.com/) for forms and validation
- [dnd-kit](https://dndkit.com/) for drag and drop
- [Recharts](https://recharts.org/) for charts
- [Tailwind CSS v4](https://tailwindcss.com/) for styling, with light and dark themes

## Run it locally

1. Clone the repo and install packages:
   ```bash
   npm install
   ```
2. Create a free project on [supabase.com](https://supabase.com/).
3. In Supabase → **SQL Editor**, run [`supabase/schema.sql`](supabase/schema.sql).
4. Copy `.env.example` to `.env` and fill in your project's URL and **anon** key
   (Supabase → Project Settings → API).
5. Start the dev server:
   ```bash
   npm run dev
   ```
   and open http://localhost:5173.

## Demo account

To show the app to someone without asking them to sign up:

1. Sign up in the app with `demo@jobtracker.dev` and a password you're happy to share.
2. In Supabase → **SQL Editor**, run [`supabase/demo-data.sql`](supabase/demo-data.sql).
   It fills that account with sample applications and interviews. Running it again resets them.

## Project structure

```
src/
├── lib/          Supabase client
├── context/      AuthContext (logged-in user and session)
├── hooks/        Data hooks: all Supabase calls live here
├── components/   Reusable UI pieces
├── pages/        One file per route
└── utils/        Plain helpers (statuses, dates, stats)
supabase/         SQL for the database and storage
```

## Deploy

The app is a static site, deployed on [Vercel](https://vercel.com/):
add `VITE_SUPABASE_URL` and `VITE_SUPABASE_KEY` as environment variables in the Vercel project,
then set Supabase → Authentication → URL Configuration → **Site URL** to the Vercel URL.
`vercel.json` sends every route to `index.html` so links like `/applications/12` work on refresh.
