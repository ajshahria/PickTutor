# PickTutor

A tutor booking website. Students compare tutors, see their real free times and book an exact slot. Tutors set weekly hours and accept or decline requests.

**Live site:** https://medi-queue-tutor-booking-system-theta.vercel.app
**API repository:** https://github.com/AbdulJulilShahria/MediQueue-Server

![Home page](docs/screenshots/home.jpg)

## Try it in two minutes

1. Open **Log in** and choose **Try as student**.
2. Open Nadia Rahman's profile, pick a free time and send the request.
3. Log out, log in again with **Try as tutor**, and accept the request with a meeting link.

Tutors, lessons and reviews are sample data. No payment is taken: students pay tutors directly.

## What it does

- **Search** by subject, price, day, time, level, city and teaching mode. Filters live in the address, so results can be shared.
- **Calendar booking** in the visitor's own time zone, with 30-minute trials and 60-minute lessons.
- **No double booking.** The database itself rejects overlapping lessons, even when requests arrive at the same moment.
- **Student dashboard:** upcoming and past lessons, change time, cancel, review, saved tutors.
- **Tutor dashboard:** requests, meeting links, weekly hours, days off, public profile.
- **Honest reviews:** only after a completed lesson, and once per lesson.
- **Tutor approval** by an admin before a profile is listed.
- Light and dark colours, phone to desktop, usable with a keyboard.

| Search | Profile and calendar | Tutor requests |
|---|---|---|
| ![Search](docs/screenshots/tutors.jpg) | ![Profile](docs/screenshots/profile.jpg) | ![Requests](docs/screenshots/teaching.jpg) |

## Built with

Next.js 16 (App Router), React 19, Tailwind CSS 4, HeroUI 3 and Better Auth. The API uses Express 5, MongoDB and Zod.

## Structure

```
src/app         pages
src/features    one folder per topic: booking, lessons, teaching, tutors, account, nav, home
src/ui          small shared building blocks
src/lib         API helpers, login setup, options
src/proxy.js    sends visitors without a login away from /dashboard and /admin
```

Pages load data on the server. The browser calls the API directly only for actions, using a short-lived token.

## Run it on your computer

You need Node.js 20.19 or newer. Start the API first, as described in its README. Then:

```bash
npm install
cp .env.example .env.development.local   # fill in BETTER_AUTH_SECRET
npm run dev
```

Open http://localhost:3000. The sample data comes from `npm run seed` in the API project, while this site is running.

| Variable | Meaning |
|---|---|
| `NEXT_PUBLIC_SERVER_URI` | Address of the API |
| `BETTER_AUTH_URL` | Address of this site |
| `BETTER_AUTH_SECRET` | Long random text that protects logins |
| `MONGO_URI` | The same database the API uses |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Optional Google login |
| `NEXT_PUBLIC_DEMO_LOGIN` | `true` shows the one-click demo logins |

For Google login, add `<site address>/api/auth/callback/google` as a redirect address in Google Cloud.

## Checks

```bash
npm run lint
npm run build
```

The booking rules are tested in the API project.

## Deploy

Deploy the API first, then this site. On Vercel, set the variables above for the live addresses. The API README explains how to add the sample data.
