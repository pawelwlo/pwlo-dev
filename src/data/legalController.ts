/**
 * Central legal/controller details for Privacy Policy and Impressum.
 * Fill verified values before production launch. Do not invent details.
 */
export const LEGAL_LAST_UPDATED = "2026-12-04";

export const legalController = {
  /** Display / trading name of the site */
  siteName: "pwlo.dev",
  websiteUrl: "https://pwlo.dev",
  contactEmail: "contact@pwlo.dev",
  /** Confirmed controller identity */
  legalName: "Paweł Włodarczyk",
  postalAddress: "Faukenstr. 21, 82467 Garmisch-Partenkirchen",
  /** Optional Impressum fields — leave placeholder until verified */
  vatId: "[VAT ID / USt-IdNr. TO BE CONFIRMED IF APPLICABLE]",
  commercialRegister: "[COMMERCIAL REGISTER DETAILS TO BE CONFIRMED IF APPLICABLE]",
  /** Content responsibility (MStV § 18) — same confirmed natural person */
  responsibleForContent: "Paweł Włodarczyk",
} as const;

/** Still-unresolved Impressum fields that must not be invented */
export const blockingLegalPlaceholders = [
  legalController.vatId,
  legalController.commercialRegister,
] as const;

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
