export type OfferCategoryId = "specialists" | "local-business";

export type OfferPackageId =
  | "moja-wizytowka"
  | "moja-marka"
  | "moj-gabinet"
  | "moja-platforma"
  | "wizytowka"
  | "profesjonalna-strona"
  | "rezerwacje-online"
  | "biznes-online";

export type OfferModuleId =
  | "bookings"
  | "payments"
  | "shop"
  | "languages"
  | "video"
  | "chat"
  | "newsletter"
  | "blog"
  | "accounts"
  | "notifications"
  | "analytics"
  | "integrations";

export type ComparisonValue = "included" | "optional" | "custom";

export type ModuleState = "included" | "bundled" | "selected" | "available";

export type ModuleUnavailableReason = "package" | "module";

export type ModuleAvailability = {
  state: ModuleState;
  reason?: ModuleUnavailableReason;
  /** When reason is "module", the add-on that bundles this one (e.g. shop → payments). */
  bundledBy?: OfferModuleId;
};

export const CUSTOM_PROJECT_ID = "custom" as const;

export type OfferModuleDefinition = {
  id: OfferModuleId;
  minPrice: number;
  currency: "PLN";
  /** once = flat starting price; per_language = multiply by language quantity */
  priceUnit: "once" | "per_language";
  /** Selecting this add-on covers these modules — they become unavailable and unpriced. */
  bundlesModuleIds: OfferModuleId[];
};

export type BillableExtra = {
  id: OfferModuleId;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type ProjectPriceEstimate = {
  packageMin: number;
  packageMax: number;
  extrasTotal: number;
  estimateMin: number;
  estimateMax: number;
  currency: "PLN";
  extras: BillableExtra[];
};

export type OfferPackageDefinition = {
  id: OfferPackageId;
  categoryId: OfferCategoryId;
  minPrice: number;
  maxPrice: number;
  currency: "PLN" | "EUR";
  highlighted: boolean;
  icon: "globe" | "store" | "calendar-check" | "trending-up" | "contact" | "shopping-bag" | "calendar-days" | "video";
  comparison: Record<string, ComparisonValue>;
  includedModuleIds: OfferModuleId[];
};

/**
 * Central map: package → optional add-ons already included in that package.
 * Used to disable add-on cards and keep extras out of enquiry/summary.
 * Kept separate from the comparison table so CMS/app rows do not invent add-ons.
 */
export const PACKAGE_INCLUDED_MODULES: Record<OfferPackageId, OfferModuleId[]> = {
  "moja-wizytowka": [],
  "moja-marka": ["shop", "payments", "accounts", "blog"],
  "moj-gabinet": ["bookings", "payments", "notifications", "accounts"],
  "moja-platforma": ["chat", "video", "payments", "accounts", "bookings"],
  wizytowka: [],
  "profesjonalna-strona": ["blog"],
  "rezerwacje-online": ["bookings", "notifications", "blog"],
  "biznes-online": ["shop", "payments", "bookings", "notifications", "languages", "blog"],
};

type OfferPackageInput = Omit<OfferPackageDefinition, "includedModuleIds">;

function definePackages(packages: OfferPackageInput[]): OfferPackageDefinition[] {
  return packages.map((pkg) => ({
    ...pkg,
    includedModuleIds: PACKAGE_INCLUDED_MODULES[pkg.id],
  }));
}

export type MaintenancePlanDefinition = {
  id: "basic" | "plus" | "pro";
  monthlyPrice: number;
  currency: "PLN";
};

/** Structural offer config shared by UI, PDF, contact prefills and calculator. */
export const offerCategories: OfferCategoryId[] = ["specialists", "local-business"];

export const offerPackages: OfferPackageDefinition[] = definePackages([
  {
    id: "moja-wizytowka",
    categoryId: "specialists",
    minPrice: 2000,
    maxPrice: 2500,
    currency: "PLN",
    highlighted: false,
    icon: "contact",
    comparison: {
      website: "included",
      expandedOffer: "optional",
      cms: "optional",
      shop: "optional",
      payments: "optional",
      bookings: "optional",
      accounts: "optional",
      notifications: "optional",
      languages: "optional",
      app: "custom",
    },
  },
  {
    id: "moja-marka",
    categoryId: "specialists",
    minPrice: 5500,
    maxPrice: 8500,
    currency: "PLN",
    highlighted: false,
    icon: "shopping-bag",
    comparison: {
      website: "included",
      expandedOffer: "included",
      cms: "included",
      shop: "included",
      payments: "included",
      bookings: "optional",
      accounts: "included",
      notifications: "optional",
      languages: "optional",
      app: "custom",
    },
  },
  {
    id: "moj-gabinet",
    categoryId: "specialists",
    minPrice: 12000,
    maxPrice: 18000,
    currency: "PLN",
    highlighted: true,
    icon: "calendar-days",
    comparison: {
      website: "included",
      expandedOffer: "included",
      cms: "included",
      shop: "optional",
      payments: "included",
      bookings: "included",
      accounts: "included",
      notifications: "included",
      languages: "optional",
      app: "custom",
    },
  },
  {
    id: "moja-platforma",
    categoryId: "specialists",
    minPrice: 22000,
    maxPrice: 32000,
    currency: "PLN",
    highlighted: false,
    icon: "video",
    comparison: {
      website: "included",
      expandedOffer: "included",
      cms: "included",
      shop: "optional",
      payments: "included",
      bookings: "included",
      accounts: "included",
      notifications: "included",
      languages: "optional",
      app: "included",
    },
  },
  {
    id: "wizytowka",
    categoryId: "local-business",
    minPrice: 2000,
    maxPrice: 2500,
    currency: "PLN",
    highlighted: false,
    icon: "globe",
    comparison: {
      website: "included",
      expandedOffer: "optional",
      cms: "optional",
      shop: "optional",
      payments: "optional",
      bookings: "optional",
      accounts: "optional",
      notifications: "optional",
      languages: "optional",
      app: "custom",
    },
  },
  {
    id: "profesjonalna-strona",
    categoryId: "local-business",
    minPrice: 4500,
    maxPrice: 6500,
    currency: "PLN",
    highlighted: false,
    icon: "store",
    comparison: {
      website: "included",
      expandedOffer: "included",
      cms: "included",
      shop: "optional",
      payments: "optional",
      bookings: "optional",
      accounts: "optional",
      notifications: "optional",
      languages: "optional",
      app: "custom",
    },
  },
  {
    id: "rezerwacje-online",
    categoryId: "local-business",
    minPrice: 8500,
    maxPrice: 12500,
    currency: "PLN",
    highlighted: true,
    icon: "calendar-check",
    comparison: {
      website: "included",
      expandedOffer: "included",
      cms: "included",
      shop: "optional",
      payments: "optional",
      bookings: "included",
      accounts: "optional",
      notifications: "included",
      languages: "optional",
      app: "custom",
    },
  },
  {
    id: "biznes-online",
    categoryId: "local-business",
    minPrice: 15000,
    maxPrice: 22000,
    currency: "PLN",
    highlighted: false,
    icon: "trending-up",
    comparison: {
      website: "included",
      expandedOffer: "included",
      cms: "included",
      shop: "included",
      payments: "included",
      bookings: "included",
      accounts: "optional",
      notifications: "included",
      languages: "included",
      app: "custom",
    },
  },
]);

export const offerModules: OfferModuleId[] = [
  "bookings",
  "payments",
  "shop",
  "languages",
  "video",
  "chat",
  "newsletter",
  "blog",
  "accounts",
  "notifications",
  "analytics",
  "integrations",
];

/** Central add-on pricing + cross-addon bundling (PLN net, starting prices). */
export const offerModuleDefinitions: Record<OfferModuleId, OfferModuleDefinition> = {
  bookings: {
    id: "bookings",
    minPrice: 1800,
    currency: "PLN",
    priceUnit: "once",
    // Basic booking email confirmations are in scope; advanced notifications stay optional.
    bundlesModuleIds: [],
  },
  payments: {
    id: "payments",
    minPrice: 1200,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  shop: {
    id: "shop",
    minPrice: 3500,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: ["payments"],
  },
  languages: {
    id: "languages",
    minPrice: 900,
    currency: "PLN",
    priceUnit: "per_language",
    bundlesModuleIds: [],
  },
  video: {
    id: "video",
    minPrice: 2500,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  chat: {
    id: "chat",
    minPrice: 2000,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  newsletter: {
    id: "newsletter",
    minPrice: 800,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  blog: {
    id: "blog",
    minPrice: 1000,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  accounts: {
    id: "accounts",
    minPrice: 2500,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  notifications: {
    id: "notifications",
    minPrice: 1000,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  analytics: {
    id: "analytics",
    minPrice: 1200,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  integrations: {
    id: "integrations",
    minPrice: 1500,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
};

export const DEFAULT_LANGUAGE_QUANTITY = 1;
export const MIN_LANGUAGE_QUANTITY = 1;
export const MAX_LANGUAGE_QUANTITY = 8;

export function getModuleDefinition(moduleId: OfferModuleId) {
  return offerModuleDefinitions[moduleId];
}

/** Modules covered by the package or by another selected add-on (not billable). */
export function getUnavailableModules(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  selectedExtras: Set<OfferModuleId>,
): Map<OfferModuleId, { reason: ModuleUnavailableReason; bundledBy?: OfferModuleId }> {
  const map = new Map<OfferModuleId, { reason: ModuleUnavailableReason; bundledBy?: OfferModuleId }>();

  if (packageId && packageId !== CUSTOM_PROJECT_ID) {
    for (const moduleId of getIncludedModuleIds(packageId)) {
      map.set(moduleId, { reason: "package" });
    }
  }

  for (const selectedId of selectedExtras) {
    if (map.has(selectedId)) {
      continue;
    }
    const definition = offerModuleDefinitions[selectedId];
    for (const bundledId of definition.bundlesModuleIds) {
      if (!map.has(bundledId)) {
        map.set(bundledId, { reason: "module", bundledBy: selectedId });
      }
    }
  }

  return map;
}

export function getModuleAvailability(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  moduleId: OfferModuleId,
  selectedExtras: Set<OfferModuleId>,
): ModuleAvailability {
  const unavailable = getUnavailableModules(packageId, selectedExtras).get(moduleId);
  if (unavailable?.reason === "package") {
    return { state: "included", reason: "package" };
  }
  if (unavailable?.reason === "module") {
    return { state: "bundled", reason: "module", bundledBy: unavailable.bundledBy };
  }
  if (selectedExtras.has(moduleId)) {
    return { state: "selected" };
  }
  return { state: "available" };
}

export function getModuleState(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  moduleId: OfferModuleId,
  selectedExtras: Set<OfferModuleId>,
): ModuleState {
  return getModuleAvailability(packageId, moduleId, selectedExtras).state;
}

/** Drop extras that are now included in the package or bundled by another remaining extra. */
export function reconcileSelectedExtras(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  extras: Set<OfferModuleId>,
): { next: Set<OfferModuleId>; removed: OfferModuleId[] } {
  let next = new Set(extras);
  const removed: OfferModuleId[] = [];
  let changed = true;

  while (changed) {
    changed = false;
    const unavailable = getUnavailableModules(packageId, next);
    for (const moduleId of [...next]) {
      if (unavailable.has(moduleId)) {
        next.delete(moduleId);
        removed.push(moduleId);
        changed = true;
      }
    }
  }

  return { next, removed };
}

export function getExtraLineTotal(moduleId: OfferModuleId, languageQuantity = DEFAULT_LANGUAGE_QUANTITY) {
  const definition = offerModuleDefinitions[moduleId];
  const quantity =
    definition.priceUnit === "per_language"
      ? Math.max(MIN_LANGUAGE_QUANTITY, languageQuantity)
      : 1;
  return {
    quantity,
    unitPrice: definition.minPrice,
    lineTotal: definition.minPrice * quantity,
  };
}

export function getBillableExtras(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  selectedExtras: Set<OfferModuleId>,
  languageQuantity = DEFAULT_LANGUAGE_QUANTITY,
): BillableExtra[] {
  const unavailable = getUnavailableModules(packageId, selectedExtras);
  const extras: BillableExtra[] = [];

  for (const moduleId of offerModules) {
    if (!selectedExtras.has(moduleId) || unavailable.has(moduleId)) {
      continue;
    }
    const line = getExtraLineTotal(moduleId, languageQuantity);
    extras.push({ id: moduleId, ...line });
  }

  return extras;
}

export function estimateProjectPrice(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  selectedExtras: Set<OfferModuleId>,
  languageQuantity = DEFAULT_LANGUAGE_QUANTITY,
): ProjectPriceEstimate | null {
  if (!packageId || packageId === CUSTOM_PROJECT_ID) {
    return null;
  }
  const pkg = getPackageById(packageId);
  if (!pkg) {
    return null;
  }
  const extras = getBillableExtras(packageId, selectedExtras, languageQuantity);
  const extrasTotal = extras.reduce((sum, item) => sum + item.lineTotal, 0);
  return {
    packageMin: pkg.minPrice,
    packageMax: pkg.maxPrice,
    extrasTotal,
    estimateMin: pkg.minPrice + extrasTotal,
    estimateMax: pkg.maxPrice + extrasTotal,
    currency: "PLN",
    extras,
  };
}

export function formatFromPrice(locale: string, amount: number, currency: "PLN" | "EUR" = "PLN") {
  const useEuro = locale === "en" || locale === "de";
  const rate = 4.3;
  if (useEuro && currency === "PLN") {
    const rounded = Math.round(amount / rate / 50) * 50;
    const formatted = new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-US").format(rounded);
    return locale === "de" ? `ab ${formatted} EUR` : `from ${formatted} EUR`;
  }
  const formatted = new Intl.NumberFormat("pl-PL").format(amount);
  return `od ${formatted} zł`;
}

export function formatEstimateRange(locale: string, min: number, max: number, currency: "PLN" | "EUR" = "PLN") {
  const useEuro = locale === "en" || locale === "de";
  const rate = 4.3;
  if (useEuro && currency === "PLN") {
    const minE = Math.round(min / rate / 50) * 50;
    const maxE = Math.round(max / rate / 50) * 50;
    const formatted = new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-US").format;
    return locale === "de"
      ? `${formatted(minE)} – ${formatted(maxE)} EUR netto`
      : `${formatted(minE)} – ${formatted(maxE)} EUR net`;
  }
  const formatted = new Intl.NumberFormat("pl-PL").format;
  return `${formatted(min)} – ${formatted(max)} zł netto`;
}

export const maintenancePlans: MaintenancePlanDefinition[] = [
  { id: "basic", monthlyPrice: 149, currency: "PLN" },
  { id: "plus", monthlyPrice: 299, currency: "PLN" },
  { id: "pro", monthlyPrice: 599, currency: "PLN" },
];

/** Set true only after business approval to publish maintenance plans. */
export const maintenancePlansPublished = false;

export const comparisonFeatureKeys = [
  "website",
  "expandedOffer",
  "cms",
  "shop",
  "payments",
  "bookings",
  "accounts",
  "notifications",
  "languages",
  "app",
] as const;

export type ComparisonFeatureKey = (typeof comparisonFeatureKeys)[number];

export function getPackagesForCategory(categoryId: OfferCategoryId) {
  return offerPackages.filter((pkg) => pkg.categoryId === categoryId);
}

export function getPackageById(packageId: OfferPackageId) {
  return offerPackages.find((pkg) => pkg.id === packageId);
}

export function getIncludedModuleIds(packageId: OfferPackageId): OfferModuleId[] {
  return getPackageById(packageId)?.includedModuleIds ?? [];
}

export const offerPackageIds: OfferPackageId[] = offerPackages.map((pkg) => pkg.id);

export function formatOfferPriceRange(
  locale: string,
  minPrice: number,
  maxPrice: number,
  currency: "PLN" | "EUR",
) {
  const useEuro = locale === "en" || locale === "de";
  const rate = 4.3;

  if (useEuro && currency === "PLN") {
    const min = Math.round(minPrice / rate / 50) * 50;
    const max = Math.round(maxPrice / rate / 50) * 50;
    const formatted = new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-US").format;
    return locale === "de"
      ? `${formatted(min)} – ${formatted(max)} EUR`
      : `${formatted(min)} – ${formatted(max)} EUR`;
  }

  const formatted = new Intl.NumberFormat("pl-PL").format;
  return `${formatted(minPrice)} – ${formatted(maxPrice)} zł`;
}
