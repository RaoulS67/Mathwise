# MathWise

Next.js App Router site for MathWise maths tutoring.

## Getting started

Run these commands from the repository root.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The old static HTML files are still in this repo until the Next app is live.

## Scripts

- `npm run dev` — start the Turbopack dev server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint

## Routes

| Old file | New route |
| --- | --- |
| `index.html` | `/` |
| `pricing.html` | `/pricing` |
| `enrol.html` | `/enrol` |
| `privacy.html` | `/privacy` |
| `thanks.html` | `/thanks` |
| `setup-payment.html` | `/setup-payment` |
| `payment-saved.html` | `/payment-saved` |
| — | `/tutors` |

Images are served from the Supabase Storage bucket `Public`.

## Tutors

Tutors sign in at `/tutors` with their email to see their lessons and confirm them. Admin logins can add one-off or weekly sessions, delete lessons, see every tutor’s lessons, and add new tutors.

Set these in `.env.local`:

- `SESSION_SECRET`
- `TUTOR_PASSWORD_ALEX`
- `TUTOR_PASSWORD_RAOUL`
- `TUTOR_PASSWORD_JACK`
- `TUTOR_PASSWORD_EYAL`
- `TUTOR_PASSWORD_SIYUAN`
- `SUPABASE_URL`
- `SUPABASE_PUBLIC_KEY`
- `SUPABASE_SECRET_KEY`

If the `lessons` table is missing, run `supabase/schema.sql` in the Supabase SQL editor. Lesson records stay in Supabase. Tutor logins are stored as Supabase Auth users and are only managed through `/tutors`.
