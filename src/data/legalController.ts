/**
 * Central legal/controller details for Privacy Policy and Impressum.
 * Sourced from Gewerbeanzeige and BZSt notifications where applicable.
 * Do not invent VAT IDs, Handelsregister numbers, or professional credentials.
 *
 * Registration reference: GEWANZ-20261204-000043-OBZRJL (valid from 04.12.2026)
 * W-IdNr. notice (BZSt, § 139c AO): DE461810080, Unterscheidungsmerkmal 00001
 */
export const LEGAL_LAST_UPDATED = "2026-12-04";

export const legalController = {
  /** Brand / trading name shown to the public */
  siteName: "pwlo.dev",
  websiteUrl: "https://pwlo.dev",
  /** Public website contact (monitored business address for DDG) */
  contactEmail: "contact@pwlo.dev",
  /**
   * Phone from Gewerbeanzeige (Niederlassung).
   * Digits as filed; normalised to common DE mobile grouping.
   */
  phone: "+49 176 57741567",
  /** Country of establishment — German law is the primary domestic framework */
  countryOfEstablishment: "Germany",
  countryOfEstablishmentCode: "DE",
  /**
   * Legal form as determined on the Gewerbeanzeige:
   * "nicht eingetragenes Einzelunternehmen"
   */
  businessStructure: "nicht eingetragenes Einzelunternehmen",
  businessStructureEn: "unregistered sole proprietorship (nicht eingetragenes Einzelunternehmen)",
  businessStructurePl:
    "niezarejestrowana w rejestrze handlowym jednoosobowa działalność gospodarcza (nicht eingetragenes Einzelunternehmen)",
  /** Trade classification under German commercial practice */
  businessClassification: "Gewerbetreibender",
  businessClassificationEn: "trader (Gewerbetreibender)",
  businessClassificationPl: "przedsiębiorca prowadzący działalność gospodarczą (Gewerbetreibender)",
  /**
   * Geschäftsbezeichnung from Gewerbeanzeige
   * (business designation / trade description filed with the authority).
   */
  businessDesignation:
    "pwlo.dev - Webentwicklung, Website-Erstellung, Entwicklung und Betrieb von Webanwendungen und SaaS-Produkten sowie digitale Dienstleistungen und Software-Abonnements.",
  /** Activity focus (Schwerpunkt) from Gewerbeanzeige */
  businessActivityFocus:
    "Webentwicklung, Website-Erstellung sowie Entwicklung und Betrieb von Webanwendungen und SaaS-Produkten",
  /**
   * Natural-person owner as filed (Inhaber: Wlodarczyk, Pawel Jan).
   * Polish diacritics restored for correct spelling of the same legal person.
   */
  legalName: "Paweł Jan Włodarczyk",
  /** Street address as on the Gewerbeanzeige (Faukenstraße 21) */
  postalAddress: "Faukenstraße 21, 82467 Garmisch-Partenkirchen",
  postalCountry: "Deutschland",
  /**
   * Optional VAT ID (USt-IdNr. pursuant to § 27a UStG).
   * Empty until a separate USt-IdNr. notice is issued — W-IdNr. is not a USt-IdNr.
   */
  vatId: "",
  /**
   * Wirtschafts-Identifikationsnummer (§ 139c AO) as notified by BZSt.
   * Published with Unterscheidungsmerkmal (DDG § 5(1) no. 6 when no USt-IdNr.).
   * Format: DE#########-#####
   */
  economicId: "DE461810080-00001",
  economicIdBase: "DE461810080",
  economicIdSuffix: "00001",
  /**
   * German Steuernummer from the W-IdNr. notice — internal / ops only.
   * Do not publish on the public Impressum.
   */
  taxNumberInternal: "119/289/40723",
  /** Content responsibility (MStV § 18) — same natural person as owner */
  responsibleForContent: "Paweł Jan Włodarczyk",
  /** Gewerbeanzeige reference (internal / docs; not a Handelsregister number) */
  gewerbeReference: "GEWANZ-20261204-000043-OBZRJL",
  gewerbeValidFrom: "2026-12-04",
} as const;

/** Manual go-live tasks that must not be invented for public pages */
export const pendingLegalGoLiveTasks = [
  "If a separate German USt-IdNr. (§ 27a UStG) is later issued, set legalController.vatId and optionally keep or adjust W-IdNr. display (DDG § 5(1) no. 6 is either/or).",
  "Confirm Supabase DPA acceptance in the live account dashboard against https://supabase.com/legal/customer-resources/data-processing-addendum.",
  "Confirm Resend DPA acceptance in the live account against https://resend.com/legal/dpa.",
  "Upgrade Vercel to Pro (or Enterprise) if the project is still on Hobby: Hobby disallows commercial use and the published DPA at https://vercel.com/legal/dpa applies to Pro/Enterprise customers only; then confirm the agreement is on file.",
  "Configure and test the contact retention purge schedule in production, or continue deleting eligible enquiries manually per the published retention periods.",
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
