import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";

const trackMock = vi.fn();

vi.mock("@vercel/analytics", () => ({
  track: (...args: unknown[]) => trackMock(...args),
}));

import {
  ANALYTICS_EVENTS,
  trackAnalyticsEvent,
  trackContactFormError,
  trackContactFormSubmit,
} from "@/lib/analytics";
import {
  PRIVACY_PREFERENCES_STORAGE_KEY,
  acceptAllPrivacyPreferences,
  readPrivacyPreferences,
  rejectOptionalPrivacyPreferences,
} from "@/lib/privacyPreferences";
import { getPrivacyPolicyCopy } from "@/i18n/privacyPolicyContent";
import { getImpressumCopy } from "@/i18n/impressumContent";
import { blockingLegalPlaceholders, legalController } from "@/data/legalController";

const root = resolve(process.cwd());

function readRepo(relativePath: string) {
  return readFileSync(resolve(root, relativePath), "utf8");
}

describe("privacy production-readiness audit", () => {
  beforeEach(() => {
    trackMock.mockReset();
    window.localStorage.clear();
  });

  it("routes Privacy Policy and Impressum for en/pl/de with locale-specific copy", () => {
    const app = readRepo("src/App.tsx");
    expect(app).toContain('path="/privacy-policy"');
    expect(app).toContain('path="/pl/privacy-policy"');
    expect(app).toContain('path="/de/privacy-policy"');
    expect(app).toContain('path="/impressum"');
    expect(app).toContain('path="/pl/impressum"');
    expect(app).toContain('path="/de/impressum"');
    expect(app).toContain("element={<PrivacyPolicy />}");
    expect(app).toContain("element={<Impressum />}");

    const policyPage = readRepo("src/pages/PrivacyPolicy.tsx");
    expect(policyPage).toContain("getPrivacyPolicyCopy");
    expect(policyPage).toContain("getLocaleFromPath");

    const en = getPrivacyPolicyCopy("en");
    const pl = getPrivacyPolicyCopy("pl");
    const de = getPrivacyPolicyCopy("de");
    expect(en.title).toBe("Privacy Policy");
    expect(pl.title).toBe("Polityka prywatności");
    expect(de.title).toBe("Datenschutzerklärung");
    expect(en.sections.length).toBe(pl.sections.length);
    expect(pl.sections.length).toBe(de.sections.length);
    expect(en.sections.some((s) => s.title.includes("Vercel") || s.id === "analytics")).toBe(true);
    expect(pl.lede).toMatch(/RODO|prywatności/i);
    expect(de.lede).toMatch(/DSGVO|Datenschutz/i);

    const impressum = getImpressumCopy("de");
    expect(impressum.title).toBe("Impressum");
    expect(impressum.sections.length).toBeGreaterThan(0);
  });

  it("centralizes confirmed controller identity and remaining Impressum placeholders", () => {
    expect(legalController.legalName).toBe("Paweł Włodarczyk");
    expect(legalController.postalAddress).toBe("Faukenstr. 21, 82467 Garmisch-Partenkirchen");
    expect(legalController.responsibleForContent).toBe("Paweł Włodarczyk");
    expect(blockingLegalPlaceholders).toEqual(
      expect.arrayContaining([
        "[VAT ID / USt-IdNr. TO BE CONFIRMED IF APPLICABLE]",
        "[COMMERCIAL REGISTER DETAILS TO BE CONFIRMED IF APPLICABLE]",
      ]),
    );

    for (const locale of ["en", "pl", "de"] as const) {
      const serialized = JSON.stringify(getPrivacyPolicyCopy(locale));
      expect(serialized).toContain(legalController.legalName);
      expect(serialized).toContain(legalController.postalAddress);
      expect(serialized).not.toContain("[LEGAL NAME TO BE CONFIRMED]");
      expect(serialized).not.toContain("[POSTAL ADDRESS IN GERMANY TO BE CONFIRMED]");
      const impressum = JSON.stringify(getImpressumCopy(locale));
      expect(impressum).toContain(legalController.legalName);
      expect(impressum).toContain(legalController.postalAddress);
    }

    const docs = readRepo("docs/privacy-compliance.md");
    expect(docs).toMatch(/VAT ID|USt-IdNr|commercial register/i);
  });

  it("does not load Umami in HTML entrypoints or source", () => {
    for (const path of ["index.html", "pl/index.html", "de/index.html"]) {
      const html = readRepo(path);
      expect(html.toLowerCase()).not.toContain("umami");
      expect(html).not.toContain("cloud.umami.is");
    }

    const pkg = readRepo("package.json");
    expect(pkg.toLowerCase()).not.toContain("umami");
  });

  it("gates Vercel Analytics on decided + analyticsEnabled", () => {
    const app = readRepo("src/App.tsx");
    expect(app).toContain("preferences.decided");
    expect(app).toContain("preferences.analyticsEnabled");
    expect(app).toContain("shouldLoadAnalytics");
    expect(app).toContain("@vercel/analytics");
  });

  it("persists cookie preferences across reload-equivalent reads", () => {
    acceptAllPrivacyPreferences();
    expect(readPrivacyPreferences()).toMatchObject({
      decided: true,
      analyticsEnabled: true,
    });

    const raw = window.localStorage.getItem(PRIVACY_PREFERENCES_STORAGE_KEY);
    expect(raw).toBeTruthy();
    expect(JSON.parse(raw!).analyticsEnabled).toBe(true);

    rejectOptionalPrivacyPreferences();
    expect(readPrivacyPreferences().analyticsEnabled).toBe(false);
  });

  it("does not track analytics events before preference opt-in", () => {
    trackContactFormSubmit();
    expect(trackMock).not.toHaveBeenCalled();

    acceptAllPrivacyPreferences();
    trackContactFormSubmit();
    expect(trackMock).toHaveBeenCalledWith(ANALYTICS_EVENTS.contactFormSubmit);
  });

  it("never passes personal data properties to track()", () => {
    acceptAllPrivacyPreferences();
    trackContactFormSubmit();
    trackContactFormError();
    trackAnalyticsEvent(ANALYTICS_EVENTS.contactEmailClick);

    for (const call of trackMock.mock.calls) {
      expect(call[0]).toMatch(/^contact_/);
      if (call.length > 1) {
        const payload = JSON.stringify(call[1]);
        expect(payload).not.toMatch(/@/);
        expect(payload.toLowerCase()).not.toContain("email");
        expect(payload.toLowerCase()).not.toContain("phone");
        expect(payload.toLowerCase()).not.toContain("name");
        expect(payload.toLowerCase()).not.toContain("message");
      }
    }
  });

  it("fires successful contact tracking only after await submitLead in Home and OfferPage", () => {
    const sources = [readRepo("src/pages/Home.tsx"), readRepo("src/pages/OfferPage.tsx")];

    for (const source of sources) {
      let searchFrom = 0;
      let pairs = 0;

      while (true) {
        const submitIndex = source.indexOf("await submitLead(", searchFrom);
        if (submitIndex === -1) {
          break;
        }

        const successTrackIndex = source.indexOf("trackContactFormSubmit()", submitIndex);
        expect(successTrackIndex).toBeGreaterThan(submitIndex);
        pairs += 1;
        searchFrom = successTrackIndex + 1;
      }

      expect(pairs).toBeGreaterThanOrEqual(1);
    }
  });

  it("defines RLS revokes for anon/authenticated on contact_submissions", () => {
    const secure = readRepo("supabase/migrations/20260706113000_secure_contact_pipeline.sql");
    expect(secure).toContain("revoke insert on table public.contact_submissions from anon, authenticated");
    expect(secure).toContain("revoke select on table public.contact_submissions from anon, authenticated");
    expect(secure).toContain('drop policy if exists "Anyone can create contact submissions"');
  });

  it("retention SQL excludes converted clients and legal holds; spam uses 90 days", () => {
    const sql = readRepo("supabase/migrations/20261204030000_contact_retention.sql");
    expect(sql).toContain("converted_to_client = false");
    expect(sql).toContain("legal_hold = false");
    expect(sql).toContain("spam_retention interval default interval '90 days'");
    expect(sql).toContain("enquiry_retention interval default interval '12 months'");
    expect(sql).toMatch(/is_spam = true[\s\S]*spam_retention/);
  });

  it("purge endpoint requires CONTACT_PURGE_JOB_KEY and rejects missing/invalid keys", () => {
    const fn = readRepo("supabase/functions/purge-contact-submissions/index.ts");
    expect(fn).toContain('Deno.env.get("CONTACT_PURGE_JOB_KEY")');
    expect(fn).toContain("x-purge-job-key");
    expect(fn).toContain("!purgeJobKey || !safeEqual");
    expect(fn).toContain('json({ error: "Unauthorized." }, 401)');
  });

  it("does not expose Resend provider bodies in client-facing alert failures", () => {
    const submitLead = readRepo("supabase/functions/submit-lead/index.ts");
    expect(submitLead).toContain("Do not forward provider response bodies");
    expect(submitLead).toContain('return "Lead saved, but email delivery failed.";');
    expect(submitLead).not.toContain("email delivery failed: ${alertError}");
  });

  it("sends a branded client confirmation email after a successful owner alert", () => {
    const submitLead = readRepo("supabase/functions/submit-lead/index.ts");
    expect(submitLead).toContain("sendClientConfirmation");
    expect(submitLead).toContain("buildClientConfirmationEmail");
    expect(submitLead).toContain("confirmationSent");
    expect(submitLead).toContain("/email-logo.png");

    const template = readRepo("supabase/functions/_shared/clientConfirmationEmail.ts");
    expect(template).toContain("#F3E308");
    expect(template).toContain("#2C4C5C");
    expect(template).toContain('subject: "We received your message — pwlo.dev"');
    expect(template).toContain('subject: "Otrzymaliśmy Twoją wiadomość — pwlo.dev"');
    expect(template).toContain('subject: "Wir haben Ihre Nachricht erhalten — pwlo.dev"');
  });

  it("footer links Impressum on desktop and mobile shells", () => {
    const footer = readRepo("src/components/privacy/SiteFooter.tsx");
    expect(footer).toContain("getImpressumPath");
    expect(footer).toContain("impressumLabel");
    expect(readRepo("src/pages/Home.tsx")).toContain("impressumLabel={copy.footer.impressum}");
    expect(readRepo("src/components/portfolio/OsHomeLayout.tsx")).toContain(
      "impressumLabel={copy.footer.impressum}",
    );
  });

  it("documentation matches key implementation facts and omits Umami", () => {
    const docs = readRepo("docs/privacy-compliance.md");
    expect(docs).toContain("pwlo-privacy-prefs-v1");
    expect(docs).toContain("converted_to_client");
    expect(docs).toContain("legal_hold");
    expect(docs).toContain("CONTACT_PURGE_JOB_KEY");
    expect(docs).toContain("contact_form_submit");
    expect(docs).toContain("not operational until");
    expect(docs).toContain("90 days");
    expect(docs).toContain("12 months");
    expect(docs).toMatch(/Not installed:[\s\S]*Umami/i);
    expect(docs).not.toMatch(/cloud\.umami\.is|script.*umami|umami\.is/i);
    expect(docs).toContain("Implemented in code");
    expect(docs).toContain("Manual verification");
  });
});
