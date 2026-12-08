---
name: new-feature
description: Use when adding a new feature or page to the job tracker app.
---

Follow this order:

1. **Plan first** — list the files to create/change and wait for my OK.
2. **Database** — if new data is needed, use the new-table steps first.
3. **Hook** — put Supabase logic in `src/hooks/useXxx.js`
   returning `{ data, loading, error, ...actions }`.
4. **Components** — small reusable pieces in `src/components/`.
5. **Page** — in `src/pages/`, add the route in `App.jsx`
   (wrap in `ProtectedRoute` if it needs login).
6. **States** — handle loading, error, and empty state.
7. **Test checklist** — give me 3–5 things to click to check it works.
8. **Commit message** — suggest one, like `feat: add status filter`.

Explain anything new I haven't used before.
