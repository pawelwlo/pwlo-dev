import {
  CUSTOM_PROJECT_ID,
  DEFAULT_LANGUAGE_QUANTITY,
  MAX_LANGUAGE_QUANTITY,
  MIN_LANGUAGE_QUANTITY,
  offerCategories,
  offerModules,
  offerPackageIds,
  type OfferCategoryId,
  type OfferModuleId,
  type OfferPackageId,
} from "@/data/offers";

export const offerSelectionStorageKey = "pwlo-offer-selection-v1";

export type OfferTabId = OfferCategoryId | typeof CUSTOM_PROJECT_ID;
export type SelectedPackageId = OfferPackageId | typeof CUSTOM_PROJECT_ID | null;

export type OfferSelectionDraft = {
  categoryId: OfferCategoryId;
  activeTab: OfferTabId;
  selectedPackageId: SelectedPackageId;
  selectedModules: OfferModuleId[];
  languageQuantity: number;
};

const categoryIds = new Set<string>(offerCategories);
const packageIds = new Set<string>([...offerPackageIds, CUSTOM_PROJECT_ID]);
const moduleIds = new Set<string>(offerModules);

function isOfferCategoryId(value: unknown): value is OfferCategoryId {
  return typeof value === "string" && categoryIds.has(value);
}

function isOfferTabId(value: unknown): value is OfferTabId {
  return value === CUSTOM_PROJECT_ID || isOfferCategoryId(value);
}

function isSelectedPackageId(value: unknown): value is SelectedPackageId {
  return value === null || (typeof value === "string" && packageIds.has(value));
}

function parseModuleIds(value: unknown): OfferModuleId[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((id): id is OfferModuleId => typeof id === "string" && moduleIds.has(id));
}

function parseLanguageQuantity(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return DEFAULT_LANGUAGE_QUANTITY;
  }

  return Math.min(MAX_LANGUAGE_QUANTITY, Math.max(MIN_LANGUAGE_QUANTITY, Math.round(value)));
}

export function loadOfferSelectionDraft(): OfferSelectionDraft | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(offerSelectionStorageKey);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as Partial<OfferSelectionDraft>;
    if (!isOfferCategoryId(parsed.categoryId) || !isOfferTabId(parsed.activeTab)) {
      return null;
    }

    if (!isSelectedPackageId(parsed.selectedPackageId)) {
      return null;
    }

    return {
      categoryId: parsed.categoryId,
      activeTab: parsed.activeTab,
      selectedPackageId: parsed.selectedPackageId,
      selectedModules: parseModuleIds(parsed.selectedModules),
      languageQuantity: parseLanguageQuantity(parsed.languageQuantity),
    };
  } catch {
    return null;
  }
}

export function saveOfferSelectionDraft(draft: OfferSelectionDraft): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(offerSelectionStorageKey, JSON.stringify(draft));
  } catch {
    // Ignore storage access errors.
  }
}

export function clearOfferSelectionDraft(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.removeItem(offerSelectionStorageKey);
  } catch {
    // Ignore storage access errors.
  }
}
