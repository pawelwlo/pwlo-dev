# Privacy & data-protection notes (pwlo.dev)

This document describes **actual** processing in the codebase and separates implemented controls from manual legal/ops work. It does **not** certify GDPR compliance.

Last reviewed: 4 December 2026.

## Implemented in code

| Control | Location / notes |
| --- | --- |
| Privacy Policy routes (`/privacy-policy`, `/pl/…`, `/de/…`) | `src/pages/PrivacyPolicy.tsx` + `src/i18n/privacyPolicyContent.ts` (full EN/PL/DE) |
| Impressum routes (`/impressum`, `/pl/…`, `/de/…`) | `src/pages/Impressum.tsx` + `src/i18n/impressumContent.ts` |
| Central controller placeholders | `src/data/legalController.ts` (shared by policy + Impressum) |
| Cookie / privacy preferences UI | Lockscreen + footer “Cookie Settings”; storage key `pwlo-privacy-prefs-v1` |
| Vercel Analytics gating | `@vercel/analytics` loads only when `decided && analyticsEnabled` (`src/App.tsx`) |
| Contact form privacy notice | Inline notice + policy link on contact flows |
| Contact event tracking (no PII payloads) | `contact_form_submit`, `contact_form_error`, `contact_email_click` |
| Retention SQL + purge auth | Migration `20261204030000_contact_retention.sql`; Edge Function `purge-contact-submissions` |
| Direct anon DB access denied (migrations) | `20260706113000_secure_contact_pipeline.sql` revokes insert/select |

**Not installed:** Umami, Google Analytics, Google Tag Manager, or other third-party cookie analytics scripts.

## Actual data processing

### Contact form

Collected fields (standard and project enquiry flows):

- Name, email, project type / package snapshot, message
- Optional company, phone, industry, deadline, budget (project flow)
- Locale, page URL, honeypot (`website`), submission duration (spam heuristics)

Flow:

1. Browser → `submitLead()` → Supabase Edge Function `submit-lead`
2. Row inserted into `public.contact_submissions` via service role
3. Resend email alert to `LEAD_ALERT_TO_EMAIL`
4. Resend branded confirmation email to the submitter (locale-aware EN/PL/DE)
5. If the owner alert fails after save, API returns an error (no false UI success). Confirmation failure is logged and does not fail the form.

Anonymous clients cannot `select`/`insert` on `contact_submissions` directly (RLS + revoked grants). Admin listing uses `admin-leads` + `ADMIN_DASHBOARD_KEY`.

### Supabase

- Database + Edge Functions for lead intake, admin listing, and optional purge
- Project region must be verified in the Supabase dashboard (prefer EU for this controller)

### Resend

- Transactional notification emails for new leads (to the controller)
- Transactional confirmation emails to the submitter (branded HTML + plain text)
- Confirm DPA / transfer terms in Resend account settings

### Vercel Web Analytics

- Package: `@vercel/analytics`
- Loads only after the visitor has saved privacy preferences **and** enabled measurement
- According to [Vercel’s privacy docs](https://vercel.com/docs/analytics/privacy-policy): no conventional third-party cookies for identification; visitor represented by a short-lived request hash; aggregated page views / referrers / coarse geo / device / browser
- Custom events (no personal payloads):

| Event | When |
| --- | --- |
| `contact_form_submit` | Backend confirms successful submission |
| `contact_form_error` | Submission fails |
| `contact_email_click` | Existing `mailto:` links in contact UI |

Phone / WhatsApp / LinkedIn click events are **not** instrumented because those channels are not present in the UI.

Inspect events: Vercel project → **Analytics** → **Events**.

### Cookies / local storage

- Language preference cookie (`geoLocale` helper)
- Privacy preferences in `localStorage` key `pwlo-privacy-prefs-v1`
- Legacy keys `pwlo-privacy-accepted-v2` / `pwlo-desktop-privacy-consent` are migrated

Essential preference storage is required for site operation. Optional cookieless Vercel Web Analytics is controllable via Cookie Settings (privacy preference, not a separate cookie tracker).

## Data retention

Schema additions (migration `20261204030000_contact_retention.sql`):

| Column | Purpose |
| --- | --- |
| `last_activity_at` | Last meaningful activity (defaults to `submitted_at`) |
| `converted_to_client` | Protects active client / project records from routine purge |
| `legal_hold` | Protects statutory / claims retention |
| `retention_notes` | Optional operator note (avoid unnecessary personal data) |

Function: `public.purge_expired_contact_submissions(enquiry_retention, spam_retention)`

Deletes **only** when:

- `converted_to_client = false`
- `legal_hold = false`
- and age vs `last_activity_at` exceeds:
  - **12 months** for normal enquiries
  - **90 days** for `is_spam = true`

Logging table `contact_submission_purge_log` stores timestamps and **aggregate counts only** — never names/emails/messages.

### Changing retention

```sql
select public.purge_expired_contact_submissions(
  interval '12 months',
  interval '90 days'
);
```

### Identifying records that must be retained

```sql
update public.contact_submissions
set converted_to_client = true,
    retention_notes = 'Active engagement'
where email = 'client@example.com'; -- operator-controlled criteria

update public.contact_submissions
set legal_hold = true,
    retention_notes = 'Potential claim / statutory keep'
where id = '...';
```

**Automatic deletion is not operational until a schedule is configured and verified** in the live project.

## Manual verification

### Production Supabase RLS / grants (read-only inspection)

Run in the **live** SQL editor. Do **not** alter policies blindly.

```sql
-- Table privileges visible to anon / authenticated
select grantee, privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name = 'contact_submissions'
  and grantee in ('anon', 'authenticated', 'public')
order by grantee, privilege_type;

-- Expect: no SELECT / INSERT / UPDATE / DELETE for anon or authenticated.

-- RLS enabled?
select relname, relrowsecurity, relforcerowsecurity
from pg_class
where relname = 'contact_submissions';

-- Policies on contact_submissions
select polname, polcmd, polroles::regrole[], polqual::text, polwithcheck::text
from pg_policy
join pg_class on pg_class.oid = pg_policy.polrelid
where relname = 'contact_submissions';

-- Purge RPC not callable by anon/authenticated
select p.proname, r.rolname, has_function_privilege(r.oid, p.oid, 'EXECUTE') as can_execute
from pg_proc p
cross join pg_roles r
where p.proname = 'purge_expired_contact_submissions'
  and r.rolname in ('anon', 'authenticated', 'service_role');
```

**Behavioural checks (anon key only — never paste service role into the browser):**

1. Attempt `select * from contact_submissions` via Supabase JS with the **anon** key → expect permission / RLS denial.
2. Attempt direct `insert` with anon key → expect denial.
3. Attempt `update` / `delete` with anon key → expect denial.
4. Submit via the public site contact form → Edge Function `submit-lead` still succeeds (service role).
5. Call `admin-leads` without `ADMIN_DASHBOARD_KEY` → expect 401; with valid key → listing works.

### Purge endpoint (curl)

Replace `PROJECT_REF` only. Pass the secret from your password manager; **do not** commit or log the real key.

```bash
# Missing header → 401
curl -sS -o /tmp/purge-missing.json -w "%{http_code}\n" \
  -X POST "https://PROJECT_REF.supabase.co/functions/v1/purge-contact-submissions"

# Invalid key → 401
curl -sS -o /tmp/purge-bad.json -w "%{http_code}\n" \
  -X POST "https://PROJECT_REF.supabase.co/functions/v1/purge-contact-submissions" \
  -H "x-purge-job-key: intentionally-wrong"

# Valid key → 200 + aggregate counts only (no PII in body)
curl -sS -o /tmp/purge-ok.json -w "%{http_code}\n" \
  -X POST "https://PROJECT_REF.supabase.co/functions/v1/purge-contact-submissions" \
  -H "x-purge-job-key: ${CONTACT_PURGE_JOB_KEY}"

cat /tmp/purge-ok.json
# Expect shape like: {"ok":true,"result":{"success":true,"deleted_enquiries":N,"deleted_spam":N,...}}
```

Confirm error bodies are generic (`Unauthorized.` / `Purge job failed.`) with no secrets or personal data.

### Scheduling purge

#### Option A — `pg_cron` (if enabled)

```sql
select cron.schedule(
  'purge-expired-contact-submissions',
  '15 3 * * *',
  $$select public.purge_expired_contact_submissions();$$
);
```

#### Option B — Edge Function + cron

1. Set secret `CONTACT_PURGE_JOB_KEY` in the Supabase project
2. Deploy `purge-contact-submissions`
3. Schedule daily `POST` with header `x-purge-job-key: <secret>`
4. Inspect `contact_submission_purge_log` for count-only rows

Until one of these is live **and** tested, treat automatic deletion as **not running**.

### Provider / legal checklist

- [ ] Verify Supabase project region (prefer EU)
- [ ] Review and execute Supabase DPA
- [ ] Review Resend DPA and international transfer safeguards
- [ ] Review Vercel data-processing terms for Analytics + hosting
- [x] Controller legal name and German postal address set in `src/data/legalController.ts` (Paweł Włodarczyk, Faukenstr. 21, 82467 Garmisch-Partenkirchen)
- [ ] Confirm optional Impressum fields (VAT / USt-IdNr., commercial register) or mark N/A with counsel
- [ ] Confirm statutory retention periods with counsel (German commercial/tax rules may exceed 12 months for client records)
- [ ] Mark active clients (`converted_to_client`) / legal holds in the database
- [ ] Configure and test scheduled purge; confirm log rows without PII
- [ ] Confirm international transfer documentation (SCCs / TIAs) for each processor
- [ ] Run production RLS verification queries above
- [ ] Run purge curl verification above

### Remaining legal placeholders (do not invent values)

Confirmed in `src/data/legalController.ts`:

- Legal name: Paweł Włodarczyk
- Postal address: Faukenstr. 21, 82467 Garmisch-Partenkirchen
- Responsible for content (MStV § 18): Paweł Włodarczyk

Still unresolved until verified or marked N/A with counsel:

- `[VAT ID / USt-IdNr. TO BE CONFIRMED IF APPLICABLE]`
- `[COMMERCIAL REGISTER DETAILS TO BE CONFIRMED IF APPLICABLE]`

## Security notes (code)

- Contact inserts only via `submit-lead` service role
- `admin-leads` requires `ADMIN_DASHBOARD_KEY` (constant-time compare)
- Purge job requires `CONTACT_PURGE_JOB_KEY`
- Client-facing email failure messages no longer echo Resend response bodies
- Frontend never receives service role keys
