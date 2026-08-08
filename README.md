# DJ Booking Site — Starter

Next.js + Supabase + Stripe. Booking form with instant zone-based quotes,
testimonials, and Stripe deposit checkout.

## 1. Push to GitHub

```bash
cd dj-booking-site
git init
git add .
git commit -m "initial scaffold"
git remote add origin <your-repo-url>
git push -u origin main
```

## 2. Supabase

1. Create a project at supabase.com.
2. Go to SQL Editor → New query → paste in `supabase/schema.sql` → Run.
   This creates your tables and seeds a starting rate card.
3. Go to Settings → API and copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (keep this secret, server-only)
4. Open the `rate_zones` table and edit the numbers to match your real
   pricing — this is what drives the instant quote on the booking page.

## 3. Stripe

1. Create a Stripe account (test mode is fine to start).
2. Developers → API keys → copy the secret key → `STRIPE_SECRET_KEY`.
3. You'll set up the webhook (`STRIPE_WEBHOOK_SECRET`) after your first
   deploy, once you have a live URL — see step 5.

## 4. Vercel

1. vercel.com → Add New Project → import your GitHub repo.
2. Before deploying, add all the environment variables from `.env.example`
   under Project Settings → Environment Variables.
3. Deploy.

## 5. Connect the Stripe webhook

1. In Stripe: Developers → Webhooks → Add endpoint.
2. Endpoint URL: `https://yourdomain.vercel.app/api/webhook`
3. Event to send: `checkout.session.completed`
4. Copy the signing secret into Vercel as `STRIPE_WEBHOOK_SECRET`, then
   redeploy.

## 6. Local development

```bash
npm install
cp .env.example .env.local   # fill in your keys
npm run dev
```

## How the booking flow works

1. Someone fills out `/booking` — picks a date, enters city/state.
2. State selection triggers `/api/quote`, which matches their state to a
   zone in `rate_zones` and returns a low/high estimate instantly.
3. On submit, `/api/bookings` writes a row to `bookings` with status
   `pending`, and blocks the date if it's already taken.
4. You review pending bookings directly in the Supabase table editor.
5. Once you approve one and decide on a deposit amount, call
   `/api/checkout` (you can do this manually via a simple admin page later,
   or just trigger it from Supabase directly) — it creates a Stripe
   Checkout session and returns a payment link.
6. When they pay, the Stripe webhook fires, marks the booking
   `deposit_paid`, and blocks the date automatically.

## What's intentionally left simple (v2 ideas)

- **Admin dashboard**: right now you approve bookings and trigger deposit
  links by looking at the Supabase table directly. A small `/admin` page
  with basic auth would make this nicer.
- **Email notifications**: wire up Resend or a Supabase Edge Function so
  you get pinged the moment a request comes in.
- **Real flight pricing**: the quote is a zone-based estimate, not a live
  flight API — those (Amadeus, Duffel) are built for travel agencies and
  cost real money per lookup. The zone system gets you 90% of the value
  for $0.
