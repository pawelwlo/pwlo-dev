import {
  CUSTOM_PROJECT_ID,
  type BillableExtra,
  type OfferCategoryId,
  type OfferModuleId,
  type OfferPackageId,
} from "@/data/offers";

export type ProjectConfigPayload = {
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
  /** Billable extras with quantities and full net ranges. */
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

export type OfferEnquirePayload = ProjectConfigPayload;

export type BillableExtraView = BillableExtra & { name: string; priceLabel: string };
