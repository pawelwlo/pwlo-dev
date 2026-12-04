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
  | "orders"
  | "languages"
  | "video"
  | "chat"
  | "newsletter"
  | "blog"
  | "accounts"
  | "notifications"
  | "analytics"
  | "integrations"
  | "visitPackages"
  | "customFeatures";

export type ComparisonValue = "included" | "excluded" | "addon";

export type ModuleState = "included" | "bundled" | "selected" | "available" | "blocked";

export type ModuleUnavailableReason = "package" | "module" | "requires";

export type ModuleAvailability = {
  state: ModuleState;
  reason?: ModuleUnavailableReason;
  /** When reason is "module", the add-on that bundles this one. */
  bundledBy?: OfferModuleId;
  /** When reason is "requires", the modules that unlock this add-on. */
  requires?: OfferModuleId[];
};

export const CUSTOM_PROJECT_ID = "custom" as const;

/** Blank-configurator landing base for “Projekt na miarę”. No package discount. */
export const LANDING_BASE = {
  minPrice: 1200,
  maxPrice: 1800,
  currency: "PLN" as const,
};

export type OfferModuleDefinition = {
  id: OfferModuleId;
  minPrice: number;
  maxPrice: number;
  currency: "PLN";
  /** once = flat range; per_language = multiply both bounds by billable language count */
  priceUnit: "once" | "per_language";
  /** Selecting this add-on covers these modules — they become unavailable and unpriced. */
  bundlesModuleIds: OfferModuleId[];
  /** At least one of these must be included in the package or selected. */
  requiresModuleIds?: OfferModuleId[];
};

export type BillableExtra = {
  id: OfferModuleId;
  quantity: number;
  unitMin: number;
  unitMax: number;
  lineMin: number;
  lineMax: number;
};

export type ProjectPriceEstimate = {
  packageMin: number;
  packageMax: number;
  extrasMin: number;
  extrasMax: number;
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
  currency: "PLN";
  highlighted: boolean;
  icon:
    | "globe"
    | "store"
    | "calendar-check"
    | "trending-up"
    | "contact"
    | "shopping-bag"
    | "calendar-days"
    | "video";
  comparison: Record<string, ComparisonValue>;
  includedModuleIds: OfferModuleId[];
  /** Extra languages already covered by the package (base site language is in the tier). */
  includedLanguageCount: number;
  /** Immediate parent package for ladder / pricing integrity checks. */
  parentPackageId: OfferPackageId | null;
};

/**
 * Central map: package → optional add-ons already included in that package.
 * Used to disable add-on cards and keep extras out of enquiry/summary.
 */
export const PACKAGE_INCLUDED_MODULES: Record<OfferPackageId, OfferModuleId[]> = {
  "moja-wizytowka": [],
  "moja-marka": ["shop", "accounts", "blog"],
  "moj-gabinet": ["bookings", "payments", "notifications", "accounts"],
  "moja-platforma": [
    "bookings",
    "payments",
    "notifications",
    "accounts",
    "video",
    "chat",
    "visitPackages",
    "customFeatures",
  ],
  wizytowka: [],
  "profesjonalna-strona": [],
  "rezerwacje-online": ["bookings"],
  "biznes-online": ["bookings", "payments", "languages", "newsletter", "analytics", "orders"],
};

export const PACKAGE_INCLUDED_LANGUAGE_COUNT: Record<OfferPackageId, number> = {
  "moja-wizytowka": 0,
  "moja-marka": 0,
  "moj-gabinet": 0,
  "moja-platforma": 0,
  wizytowka: 0,
  "profesjonalna-strona": 0,
  "rezerwacje-online": 0,
  "biznes-online": 1,
};

export const PACKAGE_PARENT: Record<OfferPackageId, OfferPackageId | null> = {
  "moja-wizytowka": null,
  "moja-marka": "moja-wizytowka",
  "moj-gabinet": "moja-wizytowka",
  "moja-platforma": "moj-gabinet",
  wizytowka: null,
  "profesjonalna-strona": "wizytowka",
  "rezerwacje-online": "profesjonalna-strona",
  "biznes-online": "rezerwacje-online",
};

/** Modules newly introduced vs parent (for integrity tests / documentation). */
export const PACKAGE_NEW_MODULES: Record<OfferPackageId, OfferModuleId[]> = {
  "moja-wizytowka": [],
  "moja-marka": ["blog", "shop", "accounts"],
  "moj-gabinet": ["bookings", "payments", "accounts", "notifications"],
  "moja-platforma": ["video", "chat", "visitPackages", "customFeatures"],
  wizytowka: [],
  "profesjonalna-strona": [],
  "rezerwacje-online": ["bookings"],
  "biznes-online": ["payments", "languages", "newsletter", "analytics", "orders"],
};

type OfferPackageInput = Omit<OfferPackageDefinition, "includedModuleIds" | "includedLanguageCount" | "parentPackageId">;

function definePackages(packages: OfferPackageInput[]): OfferPackageDefinition[] {
  return packages.map((pkg) => ({
    ...pkg,
    includedModuleIds: PACKAGE_INCLUDED_MODULES[pkg.id],
    includedLanguageCount: PACKAGE_INCLUDED_LANGUAGE_COUNT[pkg.id],
    parentPackageId: PACKAGE_PARENT[pkg.id],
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
      expandedOffer: "excluded",
      cms: "excluded",
      bookings: "excluded",
      bookingConfirmation: "excluded",
      notifications: "excluded",
      orders: "excluded",
      payments: "excluded",
      newsletter: "excluded",
      analytics: "excluded",
      languages: "addon",
      shop: "excluded",
      accounts: "excluded",
      customFeatures: "addon",
    },
  },
  {
    id: "moja-marka",
    categoryId: "specialists",
    minPrice: 7400,
    maxPrice: 10300,
    currency: "PLN",
    highlighted: false,
    icon: "shopping-bag",
    comparison: {
      website: "included",
      expandedOffer: "included",
      cms: "included",
      bookings: "excluded",
      bookingConfirmation: "excluded",
      notifications: "excluded",
      orders: "included",
      payments: "excluded",
      newsletter: "addon",
      analytics: "addon",
      languages: "addon",
      shop: "included",
      accounts: "included",
      customFeatures: "addon",
    },
  },
  {
    id: "moj-gabinet",
    categoryId: "specialists",
    minPrice: 9700,
    maxPrice: 14000,
    currency: "PLN",
    highlighted: true,
    icon: "calendar-days",
    comparison: {
      website: "included",
      expandedOffer: "included",
      cms: "included",
      bookings: "included",
      bookingConfirmation: "included",
      notifications: "included",
      orders: "excluded",
      payments: "included",
      newsletter: "addon",
      analytics: "addon",
      languages: "addon",
      shop: "addon",
      accounts: "included",
      customFeatures: "addon",
    },
  },
  {
    id: "moja-platforma",
    categoryId: "specialists",
    minPrice: 18600,
    maxPrice: 29900,
    currency: "PLN",
    highlighted: false,
    icon: "video",
    comparison: {
      website: "included",
      expandedOffer: "included",
      cms: "included",
      bookings: "included",
      bookingConfirmation: "included",
      notifications: "included",
      orders: "excluded",
      payments: "included",
      newsletter: "addon",
      analytics: "addon",
      languages: "addon",
      shop: "addon",
      accounts: "included",
      customFeatures: "included",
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
      expandedOffer: "excluded",
      cms: "excluded",
      bookings: "excluded",
      bookingConfirmation: "excluded",
      notifications: "excluded",
      orders: "excluded",
      payments: "excluded",
      newsletter: "excluded",
      analytics: "excluded",
      languages: "excluded",
      shop: "excluded",
      accounts: "excluded",
      customFeatures: "addon",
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
      bookings: "excluded",
      bookingConfirmation: "excluded",
      notifications: "excluded",
      orders: "excluded",
      payments: "excluded",
      newsletter: "excluded",
      analytics: "excluded",
      languages: "excluded",
      shop: "excluded",
      accounts: "excluded",
      customFeatures: "addon",
    },
  },
  {
    id: "rezerwacje-online",
    categoryId: "local-business",
    minPrice: 8300,
    maxPrice: 12000,
    currency: "PLN",
    highlighted: true,
    icon: "calendar-check",
    comparison: {
      website: "included",
      expandedOffer: "included",
      cms: "included",
      bookings: "included",
      bookingConfirmation: "included",
      notifications: "excluded",
      orders: "excluded",
      payments: "excluded",
      newsletter: "excluded",
      analytics: "excluded",
      languages: "excluded",
      shop: "excluded",
      accounts: "excluded",
      customFeatures: "addon",
    },
  },
  {
    id: "biznes-online",
    categoryId: "local-business",
    minPrice: 14000,
    maxPrice: 21000,
    currency: "PLN",
    highlighted: false,
    icon: "trending-up",
    comparison: {
      website: "included",
      expandedOffer: "included",
      cms: "included",
      bookings: "included",
      bookingConfirmation: "included",
      notifications: "excluded",
      orders: "included",
      payments: "included",
      newsletter: "included",
      analytics: "included",
      languages: "included",
      shop: "excluded",
      accounts: "excluded",
      customFeatures: "addon",
    },
  },
]);

export const offerModules: OfferModuleId[] = [
  "bookings",
  "payments",
  "shop",
  "orders",
  "languages",
  "video",
  "chat",
  "newsletter",
  "blog",
  "accounts",
  "notifications",
  "analytics",
  "integrations",
  "visitPackages",
  "customFeatures",
];

/** Central add-on pricing (PLN net, full ranges). Shared across both funnels. */
export const offerModuleDefinitions: Record<OfferModuleId, OfferModuleDefinition> = {
  bookings: {
    id: "bookings",
    minPrice: 4500,
    maxPrice: 6500,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  payments: {
    id: "payments",
    minPrice: 1800,
    maxPrice: 2800,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  shop: {
    id: "shop",
    minPrice: 3500,
    maxPrice: 5000,
    currency: "PLN",
    priceUnit: "once",
    // Soft-bundled in getModuleAvailability: selecting shop alone covers orders at 0.
    // If orders is already selected, shop drops to the catalog-only range instead.
    bundlesModuleIds: [],
  },
  orders: {
    id: "orders",
    minPrice: 2000,
    maxPrice: 3200,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  languages: {
    id: "languages",
    minPrice: 900,
    maxPrice: 1400,
    currency: "PLN",
    priceUnit: "per_language",
    bundlesModuleIds: [],
  },
  video: {
    id: "video",
    minPrice: 2500,
    maxPrice: 4000,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  chat: {
    id: "chat",
    minPrice: 2000,
    maxPrice: 3200,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  newsletter: {
    id: "newsletter",
    minPrice: 800,
    maxPrice: 1200,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  blog: {
    id: "blog",
    minPrice: 1000,
    maxPrice: 1600,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  accounts: {
    id: "accounts",
    minPrice: 1800,
    maxPrice: 2600,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  notifications: {
    id: "notifications",
    minPrice: 1000,
    maxPrice: 1600,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
    requiresModuleIds: ["bookings"],
  },
  analytics: {
    id: "analytics",
    minPrice: 1200,
    maxPrice: 2000,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  integrations: {
    id: "integrations",
    minPrice: 1500,
    maxPrice: 3000,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  visitPackages: {
    id: "visitPackages",
    minPrice: 2000,
    maxPrice: 3500,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
  customFeatures: {
    id: "customFeatures",
    minPrice: 4000,
    maxPrice: 8000,
    currency: "PLN",
    priceUnit: "once",
    bundlesModuleIds: [],
  },
};

/** When orders are already included, shop is catalog-only (order/deposit part already paid). */
export const SHOP_WITH_ORDERS_PRICE = { minPrice: 1500, maxPrice: 1800 } as const;

export const DEFAULT_LANGUAGE_QUANTITY = 1;
export const MIN_LANGUAGE_QUANTITY = 1;
export const MAX_LANGUAGE_QUANTITY = 8;
export const MIN_EXTRA_LANGUAGE_QUANTITY = 0;

export function getModuleDefinition(moduleId: OfferModuleId) {
  return offerModuleDefinitions[moduleId];
}

export function getPackagesForCategory(categoryId: OfferCategoryId) {
  return offerPackages.filter((pkg) => pkg.categoryId === categoryId);
}

export function getPackageById(packageId: OfferPackageId) {
  return offerPackages.find((pkg) => pkg.id === packageId);
}

export function getIncludedModuleIds(packageId: OfferPackageId): OfferModuleId[] {
  return getPackageById(packageId)?.includedModuleIds ?? PACKAGE_INCLUDED_MODULES[packageId] ?? [];
}

export function getIncludedLanguageCount(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
): number {
  if (!packageId || packageId === CUSTOM_PROJECT_ID) {
    return 0;
  }
  return PACKAGE_INCLUDED_LANGUAGE_COUNT[packageId] ?? 0;
}

export function packageHasModule(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  moduleId: OfferModuleId,
): boolean {
  if (!packageId || packageId === CUSTOM_PROJECT_ID) {
    return false;
  }
  return getIncludedModuleIds(packageId).includes(moduleId);
}

export function hasBookingsContext(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  selectedExtras: Set<OfferModuleId>,
): boolean {
  return packageHasModule(packageId, "bookings") || selectedExtras.has("bookings");
}

export function hasOrdersContext(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  selectedExtras: Set<OfferModuleId>,
): boolean {
  return packageHasModule(packageId, "orders") || selectedExtras.has("orders");
}

/**
 * Orders are covered at 0 when:
 * - the package already includes shop (e.g. Marka), or
 * - shop is selected alone (orders not also selected).
 * If the client selected orders first, then shop, keep orders billable and use the catalog shop price.
 */
export function isOrdersCoveredByShop(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  selectedExtras: Set<OfferModuleId>,
): boolean {
  if (packageHasModule(packageId, "orders")) {
    return false;
  }
  if (packageHasModule(packageId, "shop")) {
    return true;
  }
  return selectedExtras.has("shop") && !selectedExtras.has("orders");
}

export function getModulePriceRange(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  moduleId: OfferModuleId,
  selectedExtras: Set<OfferModuleId> = new Set(),
): { minPrice: number; maxPrice: number } {
  const definition = offerModuleDefinitions[moduleId];
  if (moduleId === "shop" && hasOrdersContext(packageId, selectedExtras)) {
    return { minPrice: SHOP_WITH_ORDERS_PRICE.minPrice, maxPrice: SHOP_WITH_ORDERS_PRICE.maxPrice };
  }
  return { minPrice: definition.minPrice, maxPrice: definition.maxPrice };
}

/** Modules covered by the package or by another selected add-on (not billable). */
export function getUnavailableModules(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  selectedExtras: Set<OfferModuleId>,
): Map<OfferModuleId, { reason: ModuleUnavailableReason; bundledBy?: OfferModuleId; requires?: OfferModuleId[] }> {
  const map = new Map<
    OfferModuleId,
    { reason: ModuleUnavailableReason; bundledBy?: OfferModuleId; requires?: OfferModuleId[] }
  >();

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

  // Shop covers orders at 0 unless orders was explicitly selected first.
  // Package-included shop (e.g. Marka) → orders is "W pakiecie".
  // Shop add-on alone → orders is "W zestawie ze sklepem".
  if (moduleId === "orders" && isOrdersCoveredByShop(packageId, selectedExtras)) {
    if (packageHasModule(packageId, "shop")) {
      return { state: "included", reason: "package" };
    }
    return { state: "bundled", reason: "module", bundledBy: "shop" };
  }

  const definition = offerModuleDefinitions[moduleId];
  if (definition.requiresModuleIds?.length) {
    const satisfied = definition.requiresModuleIds.some(
      (requiredId) => packageHasModule(packageId, requiredId) || selectedExtras.has(requiredId),
    );
    if (!satisfied) {
      return { state: "blocked", reason: "requires", requires: definition.requiresModuleIds };
    }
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

/** Drop extras that are now included in the package, bundled, or missing requirements. */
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
        continue;
      }
      if (moduleId === "orders" && isOrdersCoveredByShop(packageId, next)) {
        next.delete(moduleId);
        removed.push(moduleId);
        changed = true;
        continue;
      }
      const availability = getModuleAvailability(packageId, moduleId, next);
      if (availability.state === "blocked") {
        next.delete(moduleId);
        removed.push(moduleId);
        changed = true;
      }
    }
  }

  return { next, removed };
}

/**
 * Billable language count:
 * - selected languages add-on → languageQuantity (min 1)
 * - package-included languages → languageQuantity is extras beyond the package (min 0)
 */
export function getBillableLanguageCount(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  selectedExtras: Set<OfferModuleId>,
  languageQuantity: number,
): number {
  const included = getIncludedLanguageCount(packageId);
  if (selectedExtras.has("languages") && !packageHasModule(packageId, "languages")) {
    return Math.min(MAX_LANGUAGE_QUANTITY, Math.max(MIN_LANGUAGE_QUANTITY, languageQuantity));
  }
  if (included > 0) {
    return Math.min(MAX_LANGUAGE_QUANTITY, Math.max(MIN_EXTRA_LANGUAGE_QUANTITY, languageQuantity));
  }
  return 0;
}

export function getExtraLineTotals(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  moduleId: OfferModuleId,
  selectedExtras: Set<OfferModuleId> = new Set(),
  languageQuantity = DEFAULT_LANGUAGE_QUANTITY,
): { quantity: number; unitMin: number; unitMax: number; lineMin: number; lineMax: number } {
  const definition = offerModuleDefinitions[moduleId];
  const range = getModulePriceRange(packageId, moduleId, selectedExtras);

  let quantity = 1;
  if (definition.priceUnit === "per_language") {
    if (selectedExtras.has("languages") || packageHasModule(packageId, "languages")) {
      quantity = getBillableLanguageCount(packageId, selectedExtras, languageQuantity);
    } else {
      quantity = Math.max(MIN_LANGUAGE_QUANTITY, languageQuantity);
    }
  }

  return {
    quantity,
    unitMin: range.minPrice,
    unitMax: range.maxPrice,
    lineMin: range.minPrice * Math.max(0, quantity),
    lineMax: range.maxPrice * Math.max(0, quantity),
  };
}

/** @deprecated Prefer getExtraLineTotals — kept for call sites that only need a display line. */
export function getExtraLineTotal(
  moduleId: OfferModuleId,
  languageQuantity = DEFAULT_LANGUAGE_QUANTITY,
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null = null,
  selectedExtras: Set<OfferModuleId> = new Set(),
) {
  const line = getExtraLineTotals(packageId, moduleId, selectedExtras, languageQuantity);
  return {
    quantity: line.quantity,
    unitPrice: line.unitMin,
    lineTotal: line.lineMin,
    unitMin: line.unitMin,
    unitMax: line.unitMax,
    lineMin: line.lineMin,
    lineMax: line.lineMax,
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
    if (moduleId === "orders" && isOrdersCoveredByShop(packageId, selectedExtras)) {
      continue;
    }

    const isSelectedExtra = selectedExtras.has(moduleId) && !unavailable.has(moduleId);
    const isLanguageExtraOnIncludedPackage =
      moduleId === "languages" &&
      packageHasModule(packageId, "languages") &&
      getBillableLanguageCount(packageId, selectedExtras, languageQuantity) > 0;

    if (!isSelectedExtra && !isLanguageExtraOnIncludedPackage) {
      continue;
    }
    if (unavailable.has(moduleId) && moduleId !== "languages") {
      continue;
    }

    const line = getExtraLineTotals(packageId, moduleId, selectedExtras, languageQuantity);
    if (line.quantity <= 0 || (line.lineMin <= 0 && line.lineMax <= 0)) {
      continue;
    }

    extras.push({
      id: moduleId,
      quantity: line.quantity,
      unitMin: line.unitMin,
      unitMax: line.unitMax,
      lineMin: line.lineMin,
      lineMax: line.lineMax,
    });
  }

  return extras;
}

export function estimateProjectPrice(
  packageId: OfferPackageId | typeof CUSTOM_PROJECT_ID | null,
  selectedExtras: Set<OfferModuleId>,
  languageQuantity = DEFAULT_LANGUAGE_QUANTITY,
): ProjectPriceEstimate | null {
  if (!packageId) {
    return null;
  }

  if (packageId === CUSTOM_PROJECT_ID) {
    const extras = getBillableExtras(CUSTOM_PROJECT_ID, selectedExtras, languageQuantity);
    const extrasMin = extras.reduce((sum, item) => sum + item.lineMin, 0);
    const extrasMax = extras.reduce((sum, item) => sum + item.lineMax, 0);
    return {
      packageMin: LANDING_BASE.minPrice,
      packageMax: LANDING_BASE.maxPrice,
      extrasMin,
      extrasMax,
      estimateMin: LANDING_BASE.minPrice + extrasMin,
      estimateMax: LANDING_BASE.maxPrice + extrasMax,
      currency: "PLN",
      extras,
    };
  }

  const pkg = getPackageById(packageId);
  if (!pkg) {
    return null;
  }
  const extras = getBillableExtras(packageId, selectedExtras, languageQuantity);
  const extrasMin = extras.reduce((sum, item) => sum + item.lineMin, 0);
  const extrasMax = extras.reduce((sum, item) => sum + item.lineMax, 0);
  return {
    packageMin: pkg.minPrice,
    packageMax: pkg.maxPrice,
    extrasMin,
    extrasMax,
    estimateMin: pkg.minPrice + extrasMin,
    estimateMax: pkg.maxPrice + extrasMax,
    currency: "PLN",
    extras,
  };
}

/** Shop selection covers the orders module for package-eligibility checks. */
export function selectedCoversModule(
  selectedExtras: Set<OfferModuleId>,
  moduleId: OfferModuleId,
): boolean {
  if (selectedExtras.has(moduleId)) {
    return true;
  }
  return moduleId === "orders" && selectedExtras.has("shop");
}

export function packageCoversSelectedModules(
  packageId: OfferPackageId,
  selectedExtras: Set<OfferModuleId>,
  languageQuantity = DEFAULT_LANGUAGE_QUANTITY,
): boolean {
  const included = getIncludedModuleIds(packageId);
  for (const moduleId of included) {
    if (moduleId === "languages") {
      const required = getIncludedLanguageCount(packageId);
      if (required <= 0) {
        continue;
      }
      if (!selectedExtras.has("languages") || languageQuantity < required) {
        return false;
      }
      continue;
    }
    if (!selectedCoversModule(selectedExtras, moduleId)) {
      return false;
    }
  }
  return true;
}

/**
 * Cost of taking a named package, then adding any selected modules the package
 * does not already include (shop/orders catalog rule still applies).
 */
export function estimatePackagePathPrice(
  packageId: OfferPackageId,
  selectedExtras: Set<OfferModuleId>,
  languageQuantity = DEFAULT_LANGUAGE_QUANTITY,
): ProjectPriceEstimate | null {
  return estimateProjectPrice(packageId, selectedExtras, languageQuantity);
}

export type CheaperPackageSuggestion = {
  packageId: OfferPackageId;
  pathMin: number;
  pathMax: number;
  customMin: number;
  customMax: number;
  savingMin: number;
  savingMax: number;
};

/**
 * Among packages whose included modules are all already selected, pick the path
 * that is lower on both bounds than the custom total, with the largest minimum saving.
 */
export function findCheaperPackageSuggestion(
  selectedExtras: Set<OfferModuleId>,
  languageQuantity = DEFAULT_LANGUAGE_QUANTITY,
): CheaperPackageSuggestion | null {
  const custom = estimateProjectPrice(CUSTOM_PROJECT_ID, selectedExtras, languageQuantity);
  if (!custom) {
    return null;
  }

  let best: CheaperPackageSuggestion | null = null;

  for (const pkg of offerPackages) {
    if (!packageCoversSelectedModules(pkg.id, selectedExtras, languageQuantity)) {
      continue;
    }
    const path = estimatePackagePathPrice(pkg.id, selectedExtras, languageQuantity);
    if (!path) {
      continue;
    }
    if (path.estimateMin >= custom.estimateMin || path.estimateMax >= custom.estimateMax) {
      continue;
    }
    const savingMin = custom.estimateMin - path.estimateMin;
    const savingMax = custom.estimateMax - path.estimateMax;
    if (!best || savingMin > best.savingMin) {
      best = {
        packageId: pkg.id,
        pathMin: path.estimateMin,
        pathMax: path.estimateMax,
        customMin: custom.estimateMin,
        customMax: custom.estimateMax,
        savingMin,
        savingMax,
      };
    }
  }

  return best;
}

/** Full (undiscounted) module range sum — used for parent integrity checks. */
export function sumModuleRanges(moduleIds: OfferModuleId[]): { min: number; max: number } {
  return moduleIds.reduce(
    (acc, id) => {
      const definition = offerModuleDefinitions[id];
      return { min: acc.min + definition.minPrice, max: acc.max + definition.maxPrice };
    },
    { min: 0, max: 0 },
  );
}

export function roundToHundred(value: number) {
  return Math.round(value / 100) * 100;
}

/** Polish addon count: 1 dodatek; 2–4 dodatki; 5+ / 12–14 dodatków; 22–24 dodatki. */
export function formatAddonCountPl(count: number): string {
  if (count === 1) {
    return "1 dodatek";
  }
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) {
    return `${count} dodatki`;
  }
  return `${count} dodatków`;
}

/** Indicative PLN→EUR rate for EN/DE offer displays (amounts stay stored in PLN). */
export const OFFER_PLN_PER_EUR = 4.3;

export function usesEuroDisplay(locale: string): boolean {
  return locale === "en" || locale === "de";
}

/** Convert a PLN amount to a display EUR amount, rounded to the nearest 50. */
export function convertPlnToEurDisplay(amountPln: number): number {
  return Math.round(amountPln / OFFER_PLN_PER_EUR / 50) * 50;
}

/** Single amount formatter: spaced thousands, no currency suffix. */
export function formatOfferAmount(amount: number): string {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? "-" : "";
  const digits = String(Math.abs(rounded));
  return `${sign}${digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ")}`;
}

function formatOfferDisplayAmount(_locale: string, amount: number, currency: "PLN" | "EUR"): string {
  if (currency === "EUR") {
    // European thousands separator for EUR in every locale (1.050, not 1,050).
    return new Intl.NumberFormat("de-DE").format(Math.round(amount));
  }
  return formatOfferAmount(amount);
}

function resolveOfferDisplayAmount(
  locale: string,
  amount: number,
  currency: "PLN" | "EUR",
): { amount: number; currency: "PLN" | "EUR" } {
  if (usesEuroDisplay(locale) && currency === "PLN") {
    return { amount: convertPlnToEurDisplay(amount), currency: "EUR" };
  }
  return { amount, currency };
}

function currencySuffix(currency: "PLN" | "EUR"): string {
  return currency === "EUR" ? "EUR" : "zł";
}

/** Locale-aware price range: PLN for PL, converted EUR for EN/DE. */
export function formatOfferPriceRange(
  locale: string,
  minPrice: number,
  maxPrice: number,
  currency: "PLN" | "EUR" = "PLN",
) {
  const min = resolveOfferDisplayAmount(locale, minPrice, currency);
  const max = resolveOfferDisplayAmount(locale, maxPrice, currency);
  const suffix = currencySuffix(min.currency);

  if (min.amount === max.amount) {
    return `${formatOfferDisplayAmount(locale, min.amount, min.currency)} ${suffix}`;
  }

  return `${formatOfferDisplayAmount(locale, min.amount, min.currency)} – ${formatOfferDisplayAmount(locale, max.amount, max.currency)} ${suffix}`;
}

export function formatModulePriceRange(
  locale: string,
  minPrice: number,
  maxPrice: number,
  currency: "PLN" | "EUR" = "PLN",
) {
  return formatOfferPriceRange(locale, minPrice, maxPrice, currency);
}

export function formatEstimateRange(
  locale: string,
  min: number,
  max: number,
  currency: "PLN" | "EUR" = "PLN",
) {
  const netLabel = locale === "en" ? "net" : "netto";
  return `${formatOfferPriceRange(locale, min, max, currency)} ${netLabel}`;
}

/** @deprecated Use formatModulePriceRange — no more “od” minimums in the offer UI. */
export function formatFromPrice(locale: string, amount: number, currency: "PLN" | "EUR" = "PLN") {
  return formatModulePriceRange(locale, amount, amount, currency);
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
  "bookings",
  "bookingConfirmation",
  "notifications",
  "orders",
  "payments",
  "newsletter",
  "analytics",
  "languages",
  "shop",
  "accounts",
  "customFeatures",
] as const;

export type ComparisonFeatureKey = (typeof comparisonFeatureKeys)[number];

export const offerPackageIds: OfferPackageId[] = offerPackages.map((pkg) => pkg.id);
