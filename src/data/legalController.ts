/**
 * Central legal/controller details for Privacy Policy and Impressum.
 * Do not invent VAT IDs, Handelsregister numbers, or professional credentials.
 */
export const LEGAL_LAST_UPDATED = "2026-12-04";

export const legalController = {
  /** Brand / trading name shown to the public */
  siteName: "pwlo.dev",
  websiteUrl: "https://pwlo.dev",
  contactEmail: "contact@pwlo.dev",
  /** Country of establishment — German law is the primary domestic framework */
  countryOfEstablishment: "Germany",
  countryOfEstablishmentCode: "DE",
  /** Sole proprietorship — not a GmbH, UG, or other registered company */
  businessStructure: "Einzelunternehmen",
  businessStructureEn: "sole proprietorship (Einzelunternehmen)",
  businessStructurePl: "jednoosobowa działalność gospodarcza (Einzelunternehmen)",
  /** Trade classification under German commercial practice */
  businessClassification: "Gewerbetreibender",
  businessClassificationEn: "trader (Gewerbetreibender)",
  businessClassificationPl: "przedsiębiorca prowadzący działalność gospodarczą (Gewerbetreibender)",
  /** Natural-person owner / data controller */
  legalName: "Paweł Włodarczyk",
  postalAddress: "Faukenstr. 21, 82467 Garmisch-Partenkirchen",
  /**
   * Optional VAT ID — only publish when a real USt-IdNr. has been issued.
   * Empty string = omit the VAT section from the public Impressum.
   */
  vatId: "",
  /** Content responsibility (MStV § 18) — same natural person as owner */
  responsibleForContent: "Paweł Włodarczyk",
} as const;

/** Manual go-live tasks that must not be invented for public pages */
export const pendingLegalGoLiveTasks = [
  "Confirm whether a German USt-IdNr. (VAT ID) has been issued; if yes, set legalController.vatId and republish Impressum.",
  "Confirm Supabase DPA acceptance in the live account dashboard against https://supabase.com/legal/customer-resources/data-processing-addendum.",
  "Confirm Resend DPA acceptance in the live account against https://resend.com/legal/dpa.",
  "Confirm Vercel plan (Pro/Enterprise required for the published DPA at https://vercel.com/legal/dpa) and whether an executed agreement is on file.",
  "Configure and test the contact retention purge schedule in production before describing it as operational.",
] as const;

/** @deprecated Prefer pendingLegalGoLiveTasks — no public placeholders remain. */
export const blockingLegalPlaceholders = [] as const;

export function formatLastUpdated(locale: "en" | "pl" | "de") {
  const date = new Date(`${LEGAL_LAST_UPDATED}T12:00:00Z`);
  return new Intl.DateTimeFormat(
    locale === "en" ? "en-GB" : locale === "pl" ? "pl-PL" : "de-DE",
    { day: "numeric", month: "long", year: "numeric" },
  ).format(date);
}

export function getImpressumPath(locale: "en" | "pl" | "de" = "en") {
  if (locale === "en") {
    return "/impressum";
  }
  return `/${locale}/impressum`;
}
