# Privacy & data-protection notes (pwlo.dev)

This document describes **actual** processing in the codebase and separates implemented controls from manual legal/ops work. It does **not** certify GDPR compliance.

Last reviewed: 4 December 2026.

## Implemented in code

| Control | Location / notes |
| --- | --- |
| Privacy Policy routes (`/privacy-policy`, `/pl/…`, `/de/…`) | `src/pages/PrivacyPolicy.tsx` + `src/i18n/privacyPolicyContent.ts` (full EN/PL/DE) |
| Impressum routes (`/impressum`, `/pl/…`, `/de/…`) | `src/pages/Impressum.tsx` + `src/i18n/impressumContent.ts` |
| Central controller / business identity | `src/data/legalController.ts` (shared by policy + Impressum) |
| Cookie / privacy preferences UI | Lockscreen + footer “Cookie Settings”; storage key `pwlo-privacy-prefs-v1` (schema version **2**) |
| Analytics default | Disabled until affirmative Accept / Customize opt-in; checkbox unchecked when undecided |
| Legacy preference migration | Old “accepted” flags → `decided: true`, `analyticsEnabled: false` (no auto opt-in) |
| Vercel Analytics gating | `@vercel/analytics` loads only when `decided && analyticsEnabled` (`src/App.tsx`) |
| Contact + speed-check privacy notices | Inline notice + policy link next to submit actions |
| Contact event tracking (no PII payloads) | `contact_form_submit`, `contact_form_error`, `contact_email_click` |
| Retention SQL + purge auth | Migration `20261204030000_contact_retention.sql`; Edge Function `purge-contact-submissions` |
| Direct anon DB access denied (migrations) | `20260706113000_secure_contact_pipeline.sql` revokes insert/select |

**Not installed:** Umami, Google Analytics, Google Tag Manager, or other third-party cookie analytics scripts.

## Provider matrix (verified vs outstanding)

### Supabase

| Field | Status |
| --- | --- |
| Role | Processor (database, Edge Functions for lead intake / admin / purge) |
| Purpose | Store contact and speed-check submissions; run `submit-lead` and related functions |
| Categories | Name/label, email, message (incl. domain for speed-check), locale, page URL, spam heuristics, retention flags |
| Primary DB location | **Verified in project config:** West EU (Paris), region id `eu-west-3` |
| Backups | Primary project backups follow the configured database region (EU for this project) |
| Logs / telemetry / support | Published DPA/subprocessor materials indicate operational processing may occur outside the EEA — **do not claim EU-only for all Supabase processing** |
| DPA | Published: https://supabase.com/legal/customer-resources/data-processing-addendum — **execution / acceptance on the live account: outstanding verification** |
| Transfer safeguards | Published DPA describes SCCs / Chapter V mechanisms where transfers occur — **account-level confirmation outstanding** |
| Outstanding | Confirm DPA acceptance in dashboard; review current subprocessor list; document any support access paths |

### Resend

| Field | Status |
| --- | --- |
| Role | Processor (transactional email) |
| Purpose | Owner alert on new enquiry; branded confirmation to submitter |
| Categories | Email addresses, enquiry topic/message content needed for the emails |
| Processing locations | Published materials indicate **primary processing outside the EU** (commonly US) — **do not claim EU-only** |
| Subprocessors | As listed in Resend’s published DPA / legal pages |
| DPA | Published: https://resend.com/legal/dpa — **execution on the live account: outstanding verification** |
| Transfer safeguards | Published DPA references EU Standard Contractual Clauses — **account-level confirmation outstanding** |
| Outstanding | Confirm DPA acceptance; review subprocessors and retention of delivery logs |

### Vercel

| Field | Status |
| --- | --- |
| Role | Processor (website hosting; optional Web Analytics) |
| Purpose | Serve the static/frontend app; aggregated traffic measurement when opted in |
| Categories | Request/hosting metadata; analytics page views / referrers / coarse geo / device (no custom PII events) |
| Processing locations | Published materials describe primary facilities commonly **outside the EEA (US)** for hosting/analytics |
| DPA | Published: https://vercel.com/legal/dpa — applicability stated for **Pro and Enterprise** customers. **Hobby is not covered and does not allow commercial use** |
| Transfer safeguards | As described in Vercel’s published DPA/terms when the DPA applies |
| Outstanding | **Upgrade to Pro (or Enterprise) if still on Hobby**, then confirm the published DPA applies / is on file; review Analytics + hosting subprocessors; ensure Web Analytics is enabled in the project dashboard |

Never invent signed agreements. Public Privacy Policy text summarises published provider descriptions and the known Supabase region; unresolved contract status stays in this document.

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

### Website speed-check form

UI: “Sprawdź bezpłatnie szybkość swojej strony” / SpeedTestForm (`src/components/portfolio/UtilityWindows.tsx`).

Collects:

- Website domain
- Email address
- Optional message/notes

Flow (same pipeline as contact — **not** a separate speed-testing API):

1. Frontend builds message `Speed audit request for: {domain}` (+ notes)
2. `submitLead({ name: "Speed Audit Request", email, projectType, message, … })`
3. Same Supabase `submit-lead` → `contact_submissions` → Resend owner alert + client confirmation

**No** PageSpeed, Lighthouse, or other third-party speed tester receives the submitted domain or email from this form. The submission is an enquiry for a human/manual speed audit response.

Retention: same table and purge rules as other contact submissions.

### Vercel Web Analytics

- Package: `@vercel/analytics`
- Loads only after the visitor has saved privacy preferences **and** explicitly enabled measurement (`decided && analyticsEnabled`)
- Legal basis treated as **Art. 6(1)(a) consent** in the published policy (not legitimate interest as a substitute)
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
- Privacy preferences in `localStorage` key `pwlo-privacy-prefs-v1` (JSON schema version **2**)
- Legacy keys `pwlo-privacy-accepted-v2` / `pwlo-desktop-privacy-consent` migrate to decided + **analytics disabled**
- Version-1 stored preferences keep the visitor’s explicit Accept/Reject/Customize choice; undecided defaults never invent analytics consent

Essential preference storage is required for site operation. Optional cookieless Vercel Web Analytics is controllable via Cookie Settings and is **off until opt-in**.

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
  - **12 months** for normal enquiries (including speed-check rows)
  - **90 days** for `is_spam = true`

Logging table `contact_submission_purge_log` stores timestamps and **aggregate counts only** — never names/emails/messages.

**No automatic daily purge is claimed as live.** Until a schedule is configured and verified, the controller deletes eligible enquiries **manually** after ~12 months (ordinary) / ~90 days (spam), excluding `converted_to_client` and `legal_hold`. The public Privacy Policy states this manual practice.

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

### Business / legal structure (documented)

Confirmed in `src/data/legalController.ts` from Gewerbeanzeige **GEWANZ-20261204-000043-OBZRJL** (valid from 04.12.2026) and reflected in EN/PL/DE Privacy Policy + Impressum:

| Field | Value |
| --- | --- |
| Country of establishment | Germany |
| Legal form | nicht eingetragenes Einzelunternehmen (unregistered sole proprietorship) |
| Classification | Gewerbetreibender |
| Geschäftsbezeichnung | pwlo.dev - Webentwicklung, Website-Erstellung, Entwicklung und Betrieb von Webanwendungen und SaaS-Produkten sowie digitale Dienstleistungen und Software-Abonnements. |
| Activity focus | Webentwicklung, Website-Erstellung sowie Entwicklung und Betrieb von Webanwendungen und SaaS-Produkten |
| Brand / trading name | pwlo.dev |
| Owner / controller | Paweł Jan Włodarczyk (filed as Wlodarczyk, Pawel Jan) |
| Address | Faukenstraße 21, 82467 Garmisch-Partenkirchen, Deutschland (Bavaria) |
| Phone (Gewerbe) | +49 176 57741567 |
| Public email | contact@pwlo.dev |
| W-IdNr. (§ 139c AO / BZSt) | DE461810080-00001 (published on Impressum; **not** a USt-IdNr.) |
| USt-IdNr. (§ 27a UStG) | Not issued / not published |
| Steuernummer | Held internally only — **not** published on the website |
| Content responsibility (MStV § 18) | Paweł Jan Włodarczyk |
| Competent German supervisory authority (Art. 77) | Bayerisches Landesamt für Datenschutzaufsicht (BayLDA) — https://www.lda.bayern.de/ |
| Poland complaint option (does not replace BayLDA for the controller) | Urząd Ochrony Danych Osobowych (UODO) — https://uodo.gov.pl/ |

Legal framing used in the published notices:

- **German law** is the primary domestic framework for the controller.
- **EU law** applies, especially the **GDPR**.
- **Impressum** provider ID cites the German **DDG** (§ 5), not a GmbH/UG register entry.
- **Privacy / cookies** reference **GDPR**, **BDSG**, and **TDDDG** where device storage/access rules apply.
- The business is **not** described as a GmbH, UG, or Handelsregister company; no invented Handelsregister number is published.
- VAT / USt-IdNr. is **omitted** from the public Impressum until a real number is issued and set in `legalController.vatId`.
- Notices **do not** claim that every Polish or other national consumer-law requirement is governed exclusively by German law.
- Notices **do not** claim that all personal data stays in the EU merely because the primary Supabase DB is in Paris.

### Provider / legal checklist (manual go-live)

- [x] Supabase primary DB region documented as West EU (Paris) / `eu-west-3`
- [ ] Confirm Supabase DPA acceptance in the live account against the published DPA
- [ ] Confirm Resend DPA acceptance in the live account
- [ ] **Upgrade Vercel to Pro** if the project is on Hobby (commercial use + published DPA); confirm DPA on file
- [x] Controller legal name, German address, and Einzelunternehmen / Gewerbetreibender structure set in `src/data/legalController.ts`
- [x] W-IdNr. DE461810080-00001 published on Impressum (DDG § 5(1) no. 6)
- [ ] If a separate USt-IdNr. is later issued, set `legalController.vatId` (either/or with W-IdNr. under DDG)
- [ ] Confirm statutory retention periods with counsel for client/accounting records (may exceed 12 months)
- [ ] Mark active clients (`converted_to_client`) / legal holds in the database
- [ ] Configure and test scheduled purge **or** keep deleting manually per published periods; confirm log rows without PII when using the job
- [ ] Confirm international transfer documentation (SCCs / TIAs) for each processor at account level
- [ ] Run production RLS verification queries above
- [ ] Run purge curl verification above
- [ ] If the business registers outside Bavaria, reassess the competent German supervisory authority

### Remaining manual tasks (do not invent values)

- VAT / USt-IdNr. (omit until issued)
- Executed / accepted DPAs for Supabase, Resend, Vercel (plan-dependent)
- Live purge schedule verification
- Account-level SCC / transfer assessment records

## Security notes (code)

- Contact inserts only via `submit-lead` service role
- `admin-leads` requires `ADMIN_DASHBOARD_KEY` (constant-time compare)
- Purge job requires `CONTACT_PURGE_JOB_KEY`
- Client-facing email failure messages no longer echo Resend response bodies
- Frontend never receives service role keys
