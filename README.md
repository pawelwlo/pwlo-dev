# pwlo.dev

Portfolio site for `pwlo.dev`, built with React, TypeScript, Vite, Tailwind CSS, and Supabase.

Vercel Analytics is enabled in the app root for production traffic measurement on Vercel deployments.

## Environment

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

Required frontend variables:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Required Supabase Edge Function secrets for contact delivery:

- `RESEND_API_KEY`
- `LEAD_ALERT_TO_EMAIL`
- `LEAD_ALERT_FROM_EMAIL`
- `ADMIN_DASHBOARD_KEY`

Optional:

- `PUBLIC_SITE_URL` (default `https://pwlo.dev`) — used for confirmation-email logo/links
- `CONTACT_PURGE_JOB_KEY` — scheduled retention purge via Edge Function

Example setup:

```bash
supabase link --project-ref <your-project-ref>
supabase secrets set \
  RESEND_API_KEY=re_xxx \
  LEAD_ALERT_TO_EMAIL=hi@pwlo.dev \
  LEAD_ALERT_FROM_EMAIL=hi@pwlo.dev \
  PUBLIC_SITE_URL=https://pwlo.dev \
  ADMIN_DASHBOARD_KEY=<strong-random-value> \
  CONTACT_PURGE_JOB_KEY=<strong-random-value>
supabase functions deploy submit-lead
supabase functions deploy admin-leads
supabase functions deploy purge-contact-submissions
supabase db push
```

The `submit-lead` function:

1. Saves the lead
2. Emails you the new enquiry alert
3. Sends the client a branded confirmation email (EN/PL/DE)

It returns an error when the lead is saved but the owner alert fails (no false UI success). Client confirmation failure is logged and does not fail the form response.

Privacy Policy: `/privacy-policy` (also `/pl/privacy-policy`, `/de/privacy-policy`). Operational privacy notes: `docs/privacy-compliance.md`.

**Retention purge is not active until you schedule it** (pg_cron or authenticated POST to `purge-contact-submissions`). See `docs/privacy-compliance.md`.
