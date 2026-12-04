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
import { blockingLegalPlaceholders, legalController, pendingLegalGoLiveTasks } from "@/data/legalController";
import { copyByLocale } from "@/i18n/translations";

const root = resolve(process.cwd());

function readRepo(relativePath: string) {
  return readFileSync(resolve(root, relativePath), "utf8");
}

function serializePolicy(locale: "en" | "pl" | "de") {
  return JSON.stringify(getPrivacyPolicyCopy(locale));
}

const DRAFT_NOTE_PATTERNS = [
  /TO BE CONFIRMED/i,
  /must be confirmed/i,
  /Do not assume EU-only/i,
  /confirmed with counsel/i,
  /potwierdzić z doradc/i,
  /mit Beratern/i,
  /Niniejsza polityka nie stwierdza, że każde przekazanie jest już zgodne z prawem/,
  /Diese Richtlinie behauptet nicht, dass jede Übermittlung bereits rechtskonform ist/,
  /This policy does not assert that every transfer is already compliant/,
  /\[VAT ID/,
  /\[COMMERCIAL REGISTER/,
  /COMMERCIAL REGISTER DETAILS TO BE CONFIRMED/i,
];

describe("privacy production-readiness audit", () => {
  beforeEach(() => {
    trackMock.mockReset();
    window.localStorage.clear();
  });

  it("routes Privacy Policy and Impressum for en/pl/de with locale-specific copy", () => {
    const app = readRepo("src/App.tsx");
    expect(app).toContain('path="/privacy-policy"');
    expect(app).toContain('path="/en/privacy-policy"');
    expect(app).toContain('Navigate to="/privacy-policy"');
    expect(app).toContain('path="/pl/privacy-policy"');
    expect(app).toContain('path="/de/privacy-policy"');
    expect(app).toContain('path="/impressum"');
    expect(app).toContain('path="/en/impressum"');
    expect(app).toContain('Navigate to="/impressum"');
    expect(app).toContain('path="/pl/impressum"');
    expect(app).toContain('path="/de/impressum"');
    expect(app).toContain("element={<PrivacyPolicy />}");
    expect(app).toContain("element={<Impressum />}");
    expect(app).toContain("url.toString()");
    expect(app).not.toContain("url.pathname + url.search");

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
    expect(en.sections.some((s) => s.id === "analytics")).toBe(true);
    expect(en.sections.some((s) => s.id === "speed-check")).toBe(true);
    expect(pl.lede).toMatch(/RODO|prywatności/i);
    expect(de.lede).toMatch(/DSGVO|Datenschutz/i);

    const impressum = getImpressumCopy("de");
    expect(impressum.title).toBe("Impressum");
    expect(impressum.sections.length).toBeGreaterThan(0);
  });

  it("centralizes Gewerbe-registered Einzelunternehmen identity without public VAT placeholders", () => {
    expect(legalController.legalName).toBe("Paweł Jan Włodarczyk");
    expect(legalController.postalAddress).toBe("Faukenstraße 21, 82467 Garmisch-Partenkirchen");
    expect(legalController.phone).toBe("+49 176 57741567");
    expect(legalController.siteName).toBe("pwlo.dev");
    expect(legalController.businessStructure).toBe("nicht eingetragenes Einzelunternehmen");
    expect(legalController.businessClassification).toBe("Gewerbetreibender");
    expect(legalController.countryOfEstablishment).toBe("Germany");
    expect(legalController.responsibleForContent).toBe("Paweł Jan Włodarczyk");
    expect(legalController.gewerbeReference).toBe("GEWANZ-20261204-000043-OBZRJL");
    expect(legalController.vatId).toBe("");
    expect(legalController.economicId).toBe("DE461810080-00001");
    expect(legalController.taxNumberInternal).toBe("119/289/40723");
    expect(blockingLegalPlaceholders).toEqual([]);
    expect(pendingLegalGoLiveTasks.some((task) => /USt-IdNr|VAT/i.test(task))).toBe(true);

    for (const locale of ["en", "pl", "de"] as const) {
      const serialized = serializePolicy(locale);
      expect(serialized).toContain(legalController.legalName);
      expect(serialized).toContain(legalController.postalAddress);
      expect(serialized).toContain("pwlo.dev");
      expect(serialized).toMatch(/GDPR|RODO|DSGVO/);
      expect(serialized).toMatch(/BDSG/);
      expect(serialized).toMatch(/TDDDG/);
      expect(serialized).not.toContain("[LEGAL NAME TO BE CONFIRMED]");
      expect(serialized).not.toMatch(/TO BE CONFIRMED/);
      expect(serialized).toContain("Einzelunternehmen");

      const impressum = JSON.stringify(getImpressumCopy(locale));
      expect(impressum).toContain(legalController.legalName);
      expect(impressum).toContain("pwlo.dev");
      expect(impressum).toContain("Einzelunternehmen");
      expect(impressum).toContain("Gewerbetreibender");
      expect(impressum).toContain(legalController.phone);
      expect(impressum).toContain("Faukenstraße");
      expect(impressum).toContain("Webentwicklung");
      expect(impressum).toContain("DE461810080-00001");
      expect(impressum).toMatch(/W-IdNr|Wirtschafts-Identifikationsnummer/);
      expect(impressum).not.toContain("119/289/40723");
      expect(impressum).toMatch(/DDG|Digitale-Dienste-Gesetz/);
      expect(impressum).not.toContain("§ 5 TMG");
      expect(impressum).not.toMatch(/TO BE CONFIRMED|PLACEHOLDER|\[VAT/i);
      expect(impressum).toMatch(/not a GmbH|Nie jest to GmbH|nicht um eine GmbH/i);
      expect(getImpressumCopy(locale).sections.some((s) => s.id === "vat")).toBe(false);
      expect(getImpressumCopy(locale).sections.some((s) => s.id === "economic-id")).toBe(true);
    }

    const docs = readRepo("docs/privacy-compliance.md");
    expect(docs).toContain("Einzelunternehmen");
    expect(docs).toContain("Gewerbetreibender");
    expect(docs).toContain("DDG");
    expect(docs).toContain("GEWANZ-20261204-000043-OBZRJL");
    expect(docs).toContain("DE461810080-00001");
    expect(docs).toMatch(/VAT|USt-IdNr/);
  });

  it("EN/PL/DE privacy policies contain no internal drafting notes", () => {
    for (const locale of ["en", "pl", "de"] as const) {
      const serialized = serializePolicy(locale);
      for (const pattern of DRAFT_NOTE_PATTERNS) {
        expect(serialized).not.toMatch(pattern);
      }
    }
  });

  it("documents providers, speed-check form, and avoids EU-only contradiction", () => {
    for (const locale of ["en", "pl", "de"] as const) {
      const copy = getPrivacyPolicyCopy(locale);
      const serialized = JSON.stringify(copy);
      expect(copy.sections.some((s) => s.id === "speed-check")).toBe(true);
      expect(serialized).toMatch(/Supabase/);
      expect(serialized).toMatch(/Resend/);
      expect(serialized).toMatch(/Vercel/);
      expect(serialized).toMatch(/eu-west-3|Paris|Paryż|Paris/);
      expect(serialized).toMatch(/BayLDA|Bayerisches Landesamt/);
      expect(serialized).toMatch(/UODO|Urz[aą]d Ochrony Danych/i);
      expect(serialized).not.toMatch(/exclusively on EU-operated systems|ausschließlich auf in der EU betriebenen Systemen|wyłącznie na systemach prowadzonych w UE/);
    }

    const en = serializePolicy("en");
    expect(en).toMatch(/Article 6\(1\)\(a\)|Art\. 6\(1\)\(a\)/);
    expect(en).toMatch(/12 months/);
    expect(en).toMatch(/90 days/);
    expect(en).toMatch(/converted|legal hold/i);
    expect(en).toMatch(/manually|manual/i);
    expect(en).toMatch(/12 months/);
    expect(en).not.toMatch(/daily production schedule is not described/);
    expect(JSON.stringify(getImpressumCopy("en"))).toMatch(/as an unregistered/i);
    expect(copyByLocale.pl.osLayout.lockscreen.title).toContain("prywatności");
    expect(serializePolicy("pl")).toContain("siedziby administratora");
    expect(serializePolicy("pl")).not.toContain("siedzidy");
  });

  it("uses a single public contact email and no pawel@ mailto", () => {
    expect(legalController.contactEmail).toBe("contact@pwlo.dev");
    const utility = readRepo("src/components/portfolio/UtilityWindows.tsx");
    expect(utility).toContain("mailto:contact@pwlo.dev");
    expect(utility).not.toContain("mailto:pawel@pwlo.dev");
    expect(utility.match(/mailto:contact@pwlo\.dev/g)?.length).toBeGreaterThanOrEqual(2);
  });

  it("does not load Umami, GA, or GTM in HTML entrypoints or source", () => {
    for (const path of ["index.html", "pl/index.html", "de/index.html"]) {
      const html = readRepo(path);
      expect(html.toLowerCase()).not.toContain("umami");
      expect(html).not.toContain("cloud.umami.is");
      expect(html.toLowerCase()).not.toContain("googletagmanager");
      expect(html.toLowerCase()).not.toContain("google-analytics");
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

  it("cookie panel uses equal choice buttons and first-layer policy link", () => {
    const panel = readRepo("src/components/privacy/CookiePreferencesPanel.tsx");
    expect(panel).toContain("lockscreen-button-choice");
    expect(panel.match(/lockscreen-button-choice/g)?.length).toBeGreaterThanOrEqual(2);
    expect(panel).not.toMatch(/handleAccept[\s\S]*button-primary/);
    expect(panel).toContain("getPrivacyPolicyPath");
    expect(panel).toContain("privacyPolicyLinkLabel");
    expect(panel).toContain("moreDetails");
    expect(panel).toContain("detailsOpen");
    expect(panel).toContain("initialPreferences.decided ? initialPreferences.analyticsEnabled : false");

    for (const locale of ["en", "pl", "de"] as const) {
      const lock = copyByLocale[locale].osLayout.lockscreen;
      expect(lock.message.toLowerCase()).toMatch(/analytics|analityk/);
      expect(lock.message.toLowerCase()).toMatch(/opt|zgody|einwillig|reject|odrzu|ablehn|off|wyłącz|aus/);
      expect(lock.moreDetails.length).toBeGreaterThan(0);
      expect(lock.hideDetails.length).toBeGreaterThan(0);
      expect(lock.privacyPolicyLinkLabel.length).toBeGreaterThan(0);
    }
  });

  it("speed-check and contact forms include privacy notices", () => {
    const utility = readRepo("src/components/portfolio/UtilityWindows.tsx");
    expect(utility).toContain("SpeedTestForm");
    expect(utility).toContain("ContactPrivacyNotice");
    expect(utility).toContain('name: "Speed Audit Request"');
    expect(utility).toContain("submitLead");
    expect(utility).not.toMatch(/pagespeed|lighthouse|gtmetrix/i);

    const enquiry = readRepo("src/components/offers/ProjectEnquiryForm.tsx");
    expect(enquiry).toContain("ContactPrivacyNotice");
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
    expect(template).toContain("I read your message and any project details you shared.");
    expect(readRepo("src/pages/Home.tsx")).toContain("await submitLead({");
    expect(readRepo("src/pages/Home.tsx")).toMatch(/handleContactSubmit[\s\S]*await submitLead\(/);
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

  it("documentation matches key implementation facts and provider matrix", () => {
    const docs = readRepo("docs/privacy-compliance.md");
    expect(docs).toContain("pwlo-privacy-prefs-v1");
    expect(docs).toContain("converted_to_client");
    expect(docs).toContain("legal_hold");
    expect(docs).toContain("CONTACT_PURGE_JOB_KEY");
    expect(docs).toContain("contact_form_submit");
    expect(docs).toMatch(/manually|No automatic daily purge/i);
    expect(docs).toContain("90 days");
    expect(docs).toContain("12 months");
    expect(docs).toContain("eu-west-3");
    expect(docs).toContain("Speed Audit Request");
    expect(docs).toContain("BayLDA");
    expect(docs).toContain("UODO");
    expect(docs).toContain("vercel.com/legal/dpa");
    expect(docs).toContain("Pro and Enterprise");
    expect(docs).toMatch(/Not installed:[\s\S]*Umami/i);
    expect(docs).not.toMatch(/cloud\.umami\.is|script.*umami|umami\.is/i);
    expect(docs).toContain("Implemented in code");
    expect(docs).toContain("Manual verification");
    expect(docs).toContain("outstanding verification");
  });
});
