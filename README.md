# PourMath

Free epoxy and resin calculators. Static HTML, no build step. Hosted on Netlify from this repo.

- `index.html` resin amount calculator
- `mix-ratio.html` A:B by weight or volume
- `deep-pour.html` layer and timeline planner
- `assets/site.js` site name and Amazon Associates tag (`SITE.amazonTag`)
- `backlog.json` upcoming tools
- `AGENT.md` the weekly update playbook Claude follows

## Netlify settings

Build command: none. Publish directory: `/` (repo root).

## Domain

The canonical URLs, `robots.txt` and `sitemap.xml` use `pourmath.com` as a placeholder. Replace it with the real domain before submitting to Google Search Console.

## Shop Pass ($5/month pour log)

Backend: Supabase project `resin-tools` (ref `fcfaizkzgqhlxxcklges`, org 27 Visual).

- Tables: `profiles` (subscription status, written only by the Stripe webhook) and `pours` (the log).
- Rules: anyone signed in reads their own pours; only an active Shop Pass can add, edit or delete. Lapsed members keep read access.
- Functions: `create-checkout`, `billing-portal`, `stripe-webhook` (source in `supabase/functions/`).

### Turn on payments (one time)

1. Stripe: create an account, then a Product "Shop Pass" with a recurring price of $5/month. Copy the price ID (`price_...`).
2. Stripe → Developers → Webhooks → add endpoint
   `https://fcfaizkzgqhlxxcklges.supabase.co/functions/v1/stripe-webhook`
   with events `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`. Copy the signing secret (`whsec_...`).
3. Stripe → Settings → Billing → Customer portal: turn it on (lets people cancel).
4. Supabase → Edge Functions → Secrets: add `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, `STRIPE_WEBHOOK_SECRET`, and `SITE_URL` (your domain, e.g. https://yourdomain.com).
5. Supabase → Authentication → URL Configuration: set Site URL to your domain and add `https://yourdomain.com/log.html` to Redirect URLs.

Start with Stripe test keys (`sk_test_...`) and card 4242 4242 4242 4242, then switch to live keys.

When the first customers arrive, move the org to Supabase Pro so the project never pauses.
