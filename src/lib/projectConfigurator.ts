import {
  CUSTOM_PROJECT_ID,
  formatOfferPriceRange,
  getPackageById,
  type OfferCategoryId,
  type OfferModuleId,
  type OfferPackageId,
} from "@/data/offers";

export type DomainStatus = "existing" | "new" | "unsure";

export type ProjectIntent =
  | "redesign"
  | "extend"
  | "migrate"
  | "maintenance"
  | "other";

export type ProjectEnquiry = {
  fullName: string;
  email: string;
  company?: string;
  phone?: string;
  industry?: string;
  domainStatus?: DomainStatus;
  existingDomain?: string;
  projectIntent?: ProjectIntent;
  preferredDomain?: string;
  message?: string;
  preferredDeadline?: string;
  budgetRange?: string;
};

export type ProjectConfigSnapshot = {
  categoryId: OfferCategoryId;
  categoryLabel: string;
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null;
  packageName: string;
  priceLabel?: string;
  minPrice?: number;
  maxPrice?: number;
  currency?: "PLN" | "EUR";
  isCustomProject: boolean;
  moduleIds: OfferModuleId[];
  moduleNames: string[];
  billableExtras?: Array<{
    id: OfferModuleId;
    name: string;
    quantity: number;
    unitPrice: number;
    unitMin?: number;
    unitMax?: number;
    lineTotal: number;
    lineMin?: number;
    lineMax?: number;
    priceLabel: string;
  }>;
  languageQuantity?: number;
  estimateMin?: number;
  estimateMax?: number;
  estimateLabel?: string;
};

const DOMAIN_PATTERN =
  /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i;

/** Strip protocol/www and lowercase for display and validation hints. */
export function normalizeDomain(input: string): string {
  let value = input.trim().toLowerCase();
  value = value.replace(/^https?:\/\//, "");
  value = value.replace(/^www\./, "");
  value = value.replace(/\/.*$/, "");
  return value;
}

export function isPlausibleDomain(input: string): boolean {
  const normalized = normalizeDomain(input);
  if (!normalized) {
    return false;
  }
  return DOMAIN_PATTERN.test(normalized);
}

export function buildProjectEnquiryProjectType(
  config: ProjectConfigSnapshot,
  locale: string,
): string {
  if (config.isCustomProject) {
    if (locale === "pl") {
      return "Projekt na miarę";
    }
    if (locale === "de") {
      return "Projekt nach Maß";
    }
    return "Tailored project";
  }
  return config.packageName;
}

export function buildProjectEnquiryMessage(
  enquiry: ProjectEnquiry,
  config: ProjectConfigSnapshot,
  locale: string,
): string {
  const lines: string[] = [];

  if (locale === "pl") {
    lines.push("Dzień dobry,", "");
    lines.push(`Interesuje mnie pakiet: ${config.packageName}.`);
    if (config.priceLabel) {
      lines.push(`Orientacyjna cena pakietu: ${config.priceLabel}.`);
    }
    if (config.billableExtras && config.billableExtras.length > 0) {
      lines.push("", "Dodatkowe funkcje:");
      for (const extra of config.billableExtras) {
        const qty = extra.quantity > 1 ? ` × ${extra.quantity}` : "";
        lines.push(`- ${extra.name}${qty} – ${extra.priceLabel}.`);
      }
    } else {
      lines.push("", "Dodatkowe funkcje: brak.");
    }
    if (config.estimateLabel) {
      lines.push("", `Szacunkowy koszt projektu: ${config.estimateLabel}.`);
    } else if (config.isCustomProject) {
      lines.push("", "Projekt indywidualny — wycena do ustalenia.");
    }
    lines.push("");
    lines.push("=== Dane kontaktowe ===");
    lines.push(`Imię i nazwisko: ${enquiry.fullName}`);
    lines.push(`E-mail: ${enquiry.email}`);
    if (enquiry.company) lines.push(`Firma: ${enquiry.company}`);
    if (enquiry.phone) lines.push(`Telefon: ${enquiry.phone}`);
    if (enquiry.industry) lines.push(`Branża: ${enquiry.industry}`);
    lines.push("");
    lines.push("=== Domena ===");
    if (!enquiry.domainStatus) {
      lines.push("Status: Do ustalenia");
    } else if (enquiry.domainStatus === "existing") {
      lines.push("Status: Istniejąca strona");
      if (enquiry.existingDomain) {
        lines.push(`Domena: ${normalizeDomain(enquiry.existingDomain)}`);
      }
      if (enquiry.projectIntent) {
        lines.push(`Cel: ${enquiry.projectIntent}`);
      }
    } else if (enquiry.domainStatus === "new") {
      lines.push("Status: Nowa strona");
      if (enquiry.preferredDomain) {
        lines.push(`Preferowana domena: ${normalizeDomain(enquiry.preferredDomain)}`);
      }
    } else {
      lines.push("Status: Nie wiem / do ustalenia");
    }
    if (enquiry.preferredDeadline) {
      lines.push(`Preferowany termin: ${enquiry.preferredDeadline}`);
    }
    if (enquiry.budgetRange) {
      lines.push(`Orientacyjny budżet: ${enquiry.budgetRange}`);
    }
    if (enquiry.message?.trim()) {
      lines.push("", "=== Dodatkowe informacje ===", enquiry.message.trim());
    }
    lines.push("", "Proszę o kontakt w sprawie projektu.");
  } else if (locale === "de") {
    lines.push("=== Projektanfrage ===", "");
    lines.push(`Kategorie: ${config.categoryLabel}`);
    lines.push(`Paket: ${config.packageName}`);
    if (config.priceLabel) {
      lines.push(`Richtpreis Paket (netto): ${config.priceLabel}`);
    }
    if (config.billableExtras && config.billableExtras.length > 0) {
      lines.push("Zusatzmodule:");
      for (const extra of config.billableExtras) {
        const qty = extra.quantity > 1 ? ` × ${extra.quantity}` : "";
        lines.push(`- ${extra.name}${qty} – ${extra.priceLabel}`);
      }
    } else {
      lines.push("Zusatzmodule: keine");
    }
    if (config.estimateLabel) {
      lines.push(`Geschätzte Projektkosten: ${config.estimateLabel}`);
    }
    lines.push("");
    lines.push("=== Kontakt ===");
    lines.push(`Name: ${enquiry.fullName}`);
    lines.push(`E-Mail: ${enquiry.email}`);
    if (enquiry.company) lines.push(`Unternehmen: ${enquiry.company}`);
    if (enquiry.phone) lines.push(`Telefon: ${enquiry.phone}`);
    if (enquiry.industry) lines.push(`Branche: ${enquiry.industry}`);
    lines.push("");
    lines.push("=== Domain ===");
    if (!enquiry.domainStatus) {
      lines.push("Status: Noch offen");
    } else if (enquiry.domainStatus === "existing") {
      lines.push("Status: Bestehende Website");
      if (enquiry.existingDomain) {
        lines.push(`Domain: ${normalizeDomain(enquiry.existingDomain)}`);
      }
      if (enquiry.projectIntent) {
        lines.push(`Ziel: ${enquiry.projectIntent}`);
      }
    } else if (enquiry.domainStatus === "new") {
      lines.push("Status: Neue Website");
      if (enquiry.preferredDomain) {
        lines.push(`Wunschdomain: ${normalizeDomain(enquiry.preferredDomain)}`);
      }
    } else {
      lines.push("Status: Noch unklar");
    }
    if (enquiry.preferredDeadline) {
      lines.push(`Wunschtermin: ${enquiry.preferredDeadline}`);
    }
    if (enquiry.budgetRange) {
      lines.push(`Budget (Richtwert): ${enquiry.budgetRange}`);
    }
    if (enquiry.message?.trim()) {
      lines.push("", "=== Nachricht ===", enquiry.message.trim());
    }
  } else {
    lines.push("=== Project enquiry ===", "");
    lines.push(`Category: ${config.categoryLabel}`);
    lines.push(`Package: ${config.packageName}`);
    if (config.priceLabel) {
      lines.push(`Indicative package price (net): ${config.priceLabel}`);
    }
    if (config.billableExtras && config.billableExtras.length > 0) {
      lines.push("Additional features:");
      for (const extra of config.billableExtras) {
        const qty = extra.quantity > 1 ? ` × ${extra.quantity}` : "";
        lines.push(`- ${extra.name}${qty} – ${extra.priceLabel}`);
      }
    } else {
      lines.push("Additional features: none");
    }
    if (config.estimateLabel) {
      lines.push(`Estimated project cost: ${config.estimateLabel}`);
    }
    lines.push("");
    lines.push("=== Contact ===");
    lines.push(`Name: ${enquiry.fullName}`);
    lines.push(`Email: ${enquiry.email}`);
    if (enquiry.company) lines.push(`Company: ${enquiry.company}`);
    if (enquiry.phone) lines.push(`Phone: ${enquiry.phone}`);
    if (enquiry.industry) lines.push(`Industry: ${enquiry.industry}`);
    lines.push("");
    lines.push("=== Domain ===");
    if (!enquiry.domainStatus) {
      lines.push("Status: To be agreed");
    } else if (enquiry.domainStatus === "existing") {
      lines.push("Status: Existing website");
      if (enquiry.existingDomain) {
        lines.push(`Domain: ${normalizeDomain(enquiry.existingDomain)}`);
      }
      if (enquiry.projectIntent) {
        lines.push(`Intent: ${enquiry.projectIntent}`);
      }
    } else if (enquiry.domainStatus === "new") {
      lines.push("Status: New website");
      if (enquiry.preferredDomain) {
        lines.push(`Preferred domain: ${normalizeDomain(enquiry.preferredDomain)}`);
      }
    } else {
      lines.push("Status: Not sure yet");
    }
    if (enquiry.preferredDeadline) {
      lines.push(`Preferred deadline: ${enquiry.preferredDeadline}`);
    }
    if (enquiry.budgetRange) {
      lines.push(`Indicative budget: ${enquiry.budgetRange}`);
    }
    if (enquiry.message?.trim()) {
      lines.push("", "=== Client message ===", enquiry.message.trim());
    }
  }

  return lines.join("\n");
}

export function configSnapshotFromPayload(
  payload: {
    categoryId: OfferCategoryId;
    packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null;
    packageName: string;
    priceLabel?: string;
    minPrice?: number;
    maxPrice?: number;
    currency?: "PLN" | "EUR";
    isCustomProject: boolean;
    moduleIds: OfferModuleId[];
    moduleNames: string[];
    billableExtras?: ProjectConfigSnapshot["billableExtras"];
    languageQuantity?: number;
    estimateMin?: number;
    estimateMax?: number;
    estimateLabel?: string;
  },
  categoryLabel: string,
  locale: string,
): ProjectConfigSnapshot {
  const pkg =
    payload.packageId && payload.packageId !== CUSTOM_PROJECT_ID
      ? getPackageById(payload.packageId)
      : undefined;
  const minPrice = payload.minPrice ?? pkg?.minPrice;
  const maxPrice = payload.maxPrice ?? pkg?.maxPrice;
  const currency = payload.currency ?? pkg?.currency;
  const priceLabel =
    payload.priceLabel ??
    (minPrice !== undefined && maxPrice !== undefined && currency
      ? formatOfferPriceRange(locale, minPrice, maxPrice, currency)
      : undefined);

  return {
    categoryId: payload.categoryId,
    categoryLabel,
    packageId: payload.packageId,
    packageName: payload.packageName,
    priceLabel,
    minPrice,
    maxPrice,
    currency,
    isCustomProject: payload.isCustomProject,
    moduleIds: payload.moduleIds,
    moduleNames: payload.moduleNames,
    billableExtras: payload.billableExtras,
    languageQuantity: payload.languageQuantity,
    estimateMin: payload.estimateMin,
    estimateMax: payload.estimateMax,
    estimateLabel: payload.estimateLabel,
  };
}