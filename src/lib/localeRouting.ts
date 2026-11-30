import type { OfferCategoryId } from "@/data/offers";
import type { Locale } from "@/i18n/translations";

const localePathMap: Record<Locale, string> = {
  en: "/",
  pl: "/pl/",
  de: "/de/",
};

const offerCategorySlugs: Record<Locale, Record<OfferCategoryId, string>> = {
  en: {
    specialists: "specialists",
    "local-business": "local-business",
  },
  pl: {
    specialists: "specjalisci",
    "local-business": "lokalny-biznes",
  },
  de: {
    specialists: "spezialisten",
    "local-business": "lokales-geschaeft",
  },
};

export function getLocaleFromPath(pathname: string): Locale {
  if (pathname === "/pl" || pathname.startsWith("/pl/")) {
    return "pl";
  }

  if (pathname === "/de" || pathname.startsWith("/de/")) {
    return "de";
  }

  return "en";
}

export function getLocalePath(locale: Locale) {
  return localePathMap[locale];
}

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "pl" || value === "de";
}

export function isOfferPath(pathname: string): boolean {
  if (pathname === "/oferta" || pathname.startsWith("/oferta/")) {
    return true;
  }
  if (pathname === "/pl/oferta" || pathname.startsWith("/pl/oferta/")) {
    return true;
  }
  if (pathname === "/de/oferta" || pathname.startsWith("/de/oferta/")) {
    return true;
  }
  return false;
}

export function getOfferCategorySlug(locale: Locale, categoryId: OfferCategoryId) {
  return offerCategorySlugs[locale][categoryId];
}

export function parseOfferCategoryFromPath(pathname: string): OfferCategoryId | undefined {
  const locale = getLocaleFromPath(pathname);
  const match = pathname.match(/\/oferta(?:\/([^/]+))?\/?$/);
  const slug = match?.[1];
  if (!slug) {
    return undefined;
  }
  const entries = Object.entries(offerCategorySlugs[locale]) as Array<[OfferCategoryId, string]>;
  return entries.find(([, value]) => value === slug)?.[0];
}

export function getOfferPagePath(locale: Locale, categoryId?: OfferCategoryId) {
  const base = locale === "en" ? "/oferta" : `${getLocalePath(locale).replace(/\/$/, "")}/oferta`;
  if (!categoryId) {
    return base;
  }
  return `${base}/${getOfferCategorySlug(locale, categoryId)}`;
}
