import "@/styles/offers.css";

import { OfferExperience } from "@/components/offers/OfferExperience";
import type { OfferEnquirePayload } from "@/components/offers/projectConfig";
import type { OfferCategoryId } from "@/data/offers";

type OffersWindowProps = {
  locale: string;
  initialCategoryId?: OfferCategoryId;
  onEnquire?: (payload: OfferEnquirePayload) => void;
};

export function OffersWindow({ locale, initialCategoryId, onEnquire }: OffersWindowProps) {
  return (
    <OfferExperience
      locale={locale}
      initialCategoryId={initialCategoryId}
      onEnquire={onEnquire}
    />
  );
}

export type { OfferEnquirePayload };