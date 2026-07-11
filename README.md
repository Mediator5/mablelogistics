# Mable Logistics LLC — Website

Modern Next.js (App Router) website for Mable Logistics LLC, Sugar Land, TX.

## Pages

- `/` — Home (hero, services overview, why us, process)
- `/services` — Freight Transportation, Dispatching, Logistics Management, Courier Services
- `/about` — Company story and values
- `/contact` — Contact form
- `/quote` — 3-step quote / booking form

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your Gmail credentials
npm run dev                  # http://localhost:3000
```

## Email setup (Gmail + Nodemailer)

Form submissions (quote + contact) are emailed via Gmail SMTP. In `.env.local`:

```
GMAIL_USER=the-gmail-account-that-sends@gmail.com
GMAIL_APP_PASSWORD=xxxxxxxxxxxxxxxx
MAIL_TO=lmack8100@gmail.com
```

- `GMAIL_APP_PASSWORD` is a Google **App Password** (Google Account → Security → 2-Step Verification → App passwords). Regular passwords will not work.
- `MAIL_TO` is where inquiries are delivered. It is never displayed on the website.
- API routes: `app/api/quote/route.ts` and `app/api/contact/route.ts`. Shared mail helper: `lib/mailer.ts`.

## Using the real logo

Save the logo image as `public/logo.png`, then follow the comment at the top of
`components/Logo.tsx` to swap the styled wordmark for the image.

## Build for production

```bash
npm run build
npm start
```
