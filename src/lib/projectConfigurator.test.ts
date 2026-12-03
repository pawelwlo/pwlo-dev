import { describe, expect, it } from "vitest";

import { buildProjectEnquiryMessage, normalizeDomain } from "@/lib/projectConfigurator";

describe("projectConfigurator", () => {
  it("normalizes domains", () => {
    expect(normalizeDomain("https://www.Example.com/path")).toBe("example.com");
  });

  it("builds structured enquiry message", () => {
    const message = buildProjectEnquiryMessage(
      {
        fullName: "Jan Kowalski",
        email: "jan@example.com",
        domainStatus: "new",
        preferredDomain: "mojafirma.pl",
        message: "Proszę o kontakt.",
      },
      {
        categoryId: "specialists",
        categoryLabel: "Dla specjalistów",
        packageId: "moja-wizytowka",
        packageName: "Moja wizytówka",
        priceLabel: "2 000 – 2 500 zł",
        isCustomProject: false,
        moduleIds: ["shop"],
        moduleNames: ["Sklep internetowy"],
        billableExtras: [
          {
            id: "shop",
            name: "Sklep internetowy",
            quantity: 1,
            unitPrice: 3500,
            unitMin: 3500,
            unitMax: 5000,
            lineTotal: 3500,
            lineMin: 3500,
            lineMax: 5000,
            priceLabel: "3 500 – 5 000 zł",
          },
        ],
        estimateLabel: "5 500 – 7 500 zł netto",
      },
      "pl",
    );

    expect(message).toContain("Dzień dobry");
    expect(message).toContain("Moja wizytówka");
    expect(message).toContain("Jan Kowalski");
    expect(message).toContain("Sklep internetowy");
    expect(message).toContain("3 500 – 5 000 zł");
    expect(message).toContain("5 500 – 7 500 zł netto");
    expect(message).toContain("mojafirma.pl");
  });
});
