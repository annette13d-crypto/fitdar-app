# Fitdar founders' dashboard

Plain HTML/CSS/JS on Supabase (project `fitdar`), hosted on Vercel. It reads and writes the same tables as the app,
and the database rules decide who may do what: `owner` everything, `admin` all but team accounts, `editor` businesses only.

- `src/app.js` screens and actions, `npm install && npm run build` puts the site in `public/`
- `../supabase/migrations/004_founders_dashboard.sql` the income table
- certificates and business papers: `../supabase/migrations/013_papers.sql` (branch `trainer-certificates`), which must be applied before this version goes out
- `../supabase/functions/staff-accounts` creates team sign-ins and new passwords (owners only)
