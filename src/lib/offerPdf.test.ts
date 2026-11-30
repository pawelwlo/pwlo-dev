import { describe, expect, it } from "vitest";

import { getOfferCopy } from "@/i18n/offersCopy";
import { buildOfferLegalDisclaimerHtml, buildOfferPdfHtml } from "@/lib/offerPdf";

describe("offer PDF legal disclaimer", () => {
  it.each([
    [
      "pl",
      "Ceny oraz zakres usług przedstawione na stronie mają charakter orientacyjny i nie stanowią wiążącej oferty handlowej",
    ],
    [
      "en",
      "The prices and service descriptions displayed on this website are indicative only and do not constitute a binding offer",
    ],
    [
      "de",
      "Die auf dieser Website dargestellten Preise und Leistungsbeschreibungen dienen lediglich der Orientierung und stellen kein verbindliches Angebot dar",
    ],
  ] as const)("includes the %s disclaimer on every sheet", (locale, snippet) => {
    const copy = getOfferCopy(locale);
    expect(copy.pdf.legalDisclaimer).toContain(snippet);

    const disclaimerHtml = buildOfferLegalDisclaimerHtml(copy);
    expect(disclaimerHtml).toContain("disclaimer");
    expect(disclaimerHtml).toContain(snippet);

    const html = buildOfferPdfHtml({ locale, categoryId: "specialists", copy });
    const occurrences = html.split(snippet).length - 1;
    // Three sheets × one disclaimer each.
    expect(occurrences).toBe(3);
    expect(html).toContain('class="disclaimer"');
  });
});
