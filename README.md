# Gatoling web

Website for [Gatoling](https://gatoling.shawwals.com): the waitlist landing page, info pages, and the privacy policy linked from the iOS and Android apps.

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Supabase (waitlist, auth, daily streak) · npm.

Pages: `/` landing + waitlist, `/login`, `/register` (email/password + Google), `/dashboard` (daily streak).
Database setup: run `supabase/migrations/001_auth_profiles_streak.sql` once in the Supabase SQL Editor.

```bash
cp .env.example .env   # fill in the Supabase values
npm install
npm run dev
```

**Do not rename these paths** — the mobile apps and store listings link to them:
`/privacy-policy`, `/api/instructordata`. `/waitlist` permanently redirects to `/`.
