import { describe, expect, it } from "vitest";

import { getOfferCopy } from "@/i18n/offersCopy";
import {
  CUSTOM_PROJECT_ID,
  PACKAGE_INCLUDED_MODULES,
  PACKAGE_NEW_MODULES,
  PACKAGE_PARENT,
  comparisonFeatureKeys,
  estimateProjectPrice,
  findCheaperPackageSuggestion,
  formatAddonCountPl,
  formatOfferAmount,
  formatOfferPriceRange,
  getBillableExtras,
  getIncludedModuleIds,
  getModuleAvailability,
  getModulePriceRange,
  getModuleState,
  getPackageById,
  getPackagesForCategory,
  offerPackages,
  reconcileSelectedExtras,
  sumModuleRanges,
  type OfferModuleId,
} from "@/data/offers";

describe("offer amount formatter", () => {
  it("formats thousands with a space", () => {
    expect(formatOfferAmount(2000)).toBe("2 000");
    expect(formatOfferAmount(7400)).toBe("7 400");
    expect(formatOfferAmount(8300)).toBe("8 300");
    expect(formatOfferAmount(9700)).toBe("9 700");
    expect(formatOfferAmount(4500)).toBe("4 500");
  });

  it("formats ranges with an en dash and trailing zł", () => {
    expect(formatOfferPriceRange("pl", 2000, 2500)).toBe("2 000 – 2 500 zł");
    expect(formatOfferPriceRange("pl", 7400, 10300)).toBe("7 400 – 10 300 zł");
    expect(formatOfferPriceRange("pl", 9700, 14000)).toBe("9 700 – 14 000 zł");
    expect(formatOfferPriceRange("pl", 8300, 12000)).toBe("8 300 – 12 000 zł");
    expect(formatOfferPriceRange("pl", 4500, 6500)).toBe("4 500 – 6 500 zł");
  });

  it("converts PLN ranges to EUR for English and German", () => {
    expect(formatOfferPriceRange("en", 2000, 2500)).toBe("450 – 600 EUR");
    expect(formatOfferPriceRange("en", 9700, 14000)).toBe("2.250 – 3.250 EUR");
    expect(formatOfferPriceRange("de", 2000, 2500)).toBe("450 – 600 EUR");
    expect(formatOfferPriceRange("de", 9700, 14000)).toBe("2.250 – 3.250 EUR");
  });
});

describe("offer package pricing integrity", () => {
  it("keeps every package within parent + undiscounted new modules, and >= parent", () => {
    for (const pkg of offerPackages) {
      const parentId = PACKAGE_PARENT[pkg.id];
      if (!parentId) {
        continue;
      }
      const parent = getPackageById(parentId);
      expect(parent).toBeTruthy();
      if (!parent) {
        continue;
      }

      expect(pkg.minPrice).toBeGreaterThanOrEqual(parent.minPrice);
      expect(pkg.maxPrice).toBeGreaterThanOrEqual(parent.maxPrice);

      const newModules = PACKAGE_NEW_MODULES[pkg.id];
      if (newModules.length === 0) {
        continue;
      }

      const added = sumModuleRanges(newModules);
      expect(pkg.minPrice).toBeLessThanOrEqual(parent.minPrice + added.min);
      expect(pkg.maxPrice).toBeLessThanOrEqual(parent.maxPrice + added.max);
    }
  });

  it("uses the published package price points", () => {
    expect(getPackageById("moja-wizytowka")).toMatchObject({ minPrice: 2000, maxPrice: 2500 });
    expect(getPackageById("moja-marka")).toMatchObject({ minPrice: 7400, maxPrice: 10300 });
    expect(getPackageById("moj-gabinet")).toMatchObject({ minPrice: 9700, maxPrice: 14000 });
    expect(getPackageById("moja-platforma")).toMatchObject({ minPrice: 18600, maxPrice: 29900 });
    expect(getPackageById("wizytowka")).toMatchObject({ minPrice: 2000, maxPrice: 2500 });
    expect(getPackageById("profesjonalna-strona")).toMatchObject({ minPrice: 4500, maxPrice: 6500 });
    expect(getPackageById("rezerwacje-online")).toMatchObject({ minPrice: 8300, maxPrice: 12000 });
    expect(getPackageById("biznes-online")).toMatchObject({ minPrice: 14000, maxPrice: 21000 });
  });
});

describe("shop and orders quote totals", () => {
  it("Sklep alone adds 3 500 – 5 000 zł, locks Zamówienia, counts 1 dodatek", () => {
    const selected = new Set<"shop">(["shop"]);
    const estimate = estimateProjectPrice("moja-wizytowka", selected, 1);
    expect(formatOfferPriceRange("pl", estimate!.extrasMin, estimate!.extrasMax)).toBe(
      "3 500 – 5 000 zł",
    );
    expect(getModuleAvailability("moja-wizytowka", "orders", selected).state).toBe("bundled");
    expect(formatAddonCountPl(estimate!.extras.length)).toBe("1 dodatek");
  });

  it("Zamówienia then Sklep totals 3 500 – 5 000 zł with catalog shop and 2 dodatki", () => {
    const selected = new Set<"orders" | "shop">(["orders", "shop"]);
    const estimate = estimateProjectPrice("moja-wizytowka", selected, 1);
    expect(formatOfferPriceRange("pl", estimate!.extrasMin, estimate!.extrasMax)).toBe(
      "3 500 – 5 000 zł",
    );
    expect(
      formatOfferPriceRange(
        "pl",
        getModulePriceRange("moja-wizytowka", "shop", selected).minPrice,
        getModulePriceRange("moja-wizytowka", "shop", selected).maxPrice,
      ),
    ).toBe("1 500 – 1 800 zł");
    expect(formatAddonCountPl(estimate!.extras.length)).toBe("2 dodatki");
  });

  it("never sums Sklep + Zamówienia to 5 500 – 8 200 zł", () => {
    const shopAlone = estimateProjectPrice("moja-wizytowka", new Set(["shop"]), 1);
    const both = estimateProjectPrice("moja-wizytowka", new Set(["orders", "shop"]), 1);
    expect(shopAlone?.extrasMin).toBe(3500);
    expect(shopAlone?.extrasMax).toBe(5000);
    expect(both?.extrasMin).toBe(3500);
    expect(both?.extrasMax).toBe(5000);
    expect(both?.extrasMin).not.toBe(5500);
    expect(both?.extrasMax).not.toBe(8200);
  });

  it("Gabinet + newsletter + statystyki is 11 700 – 17 200 zł and 2 dodatki", () => {
    const estimate = estimateProjectPrice(
      "moj-gabinet",
      new Set(["newsletter", "analytics"]),
      1,
    );
    expect(formatOfferPriceRange("pl", estimate!.estimateMin, estimate!.estimateMax)).toBe(
      "11 700 – 17 200 zł",
    );
    expect(formatAddonCountPl(estimate!.extras.length)).toBe("2 dodatki");
  });

  it("Biznes + Sklep is 15 500 – 22 800 zł and 1 dodatek", () => {
    expect(getModuleState("biznes-online", "orders", new Set())).toBe("included");
    const shopRange = getModulePriceRange("biznes-online", "shop", new Set());
    expect(shopRange).toEqual({ minPrice: 1500, maxPrice: 1800 });
    const estimate = estimateProjectPrice("biznes-online", new Set(["shop"]), 0);
    expect(formatOfferPriceRange("pl", estimate!.estimateMin, estimate!.estimateMax)).toBe(
      "15 500 – 22 800 zł",
    );
    expect(formatAddonCountPl(estimate!.extras.length)).toBe("1 dodatek");
  });

  it("Marka with no further add-ons stays 7 400 – 10 300 zł", () => {
    expect(getModuleState("moja-marka", "shop", new Set())).toBe("included");
    expect(getModuleAvailability("moja-marka", "orders", new Set()).state).toBe("included");
    expect(getModuleState("moja-marka", "payments", new Set())).toBe("available");
    const estimate = estimateProjectPrice("moja-marka", new Set(["shop", "orders"]), 1);
    expect(formatOfferPriceRange("pl", estimate!.estimateMin, estimate!.estimateMax)).toBe(
      "7 400 – 10 300 zł",
    );
    expect(estimate?.extras).toEqual([]);
  });

  it("removing shop that soft-bundled orders clears both; removing catalog keeps orders", () => {
    // Selecting only shop never puts orders into the set; removing shop leaves neither.
    const shopOnly = new Set<OfferModuleId>(["shop"]);
    expect(getModuleAvailability("moja-wizytowka", "orders", shopOnly).state).toBe("bundled");
    shopOnly.delete("shop");
    expect(getModuleAvailability("moja-wizytowka", "orders", shopOnly).state).toBe("available");

    const both = new Set<OfferModuleId>(["orders", "shop"]);
    both.delete("shop");
    expect(both.has("orders")).toBe(true);
    expect(getModulePriceRange("moja-wizytowka", "shop", both)).toEqual({
      minPrice: 1500,
      maxPrice: 1800,
    });
    const ordersOnly = estimateProjectPrice("moja-wizytowka", both, 1);
    expect(ordersOnly?.extrasMin).toBe(2000);
    expect(ordersOnly?.extrasMax).toBe(3200);
  });
});

describe("offer module resolution", () => {
  it("maps package inclusions correctly", () => {
    expect(PACKAGE_INCLUDED_MODULES["moja-marka"]).toEqual(["shop", "accounts", "blog"]);
    expect(PACKAGE_INCLUDED_MODULES["moj-gabinet"]).toEqual([
      "bookings",
      "payments",
      "notifications",
      "accounts",
    ]);
    expect(PACKAGE_INCLUDED_MODULES["rezerwacje-online"]).toEqual(["bookings"]);
    expect(PACKAGE_INCLUDED_MODULES["biznes-online"]).toEqual(
      expect.arrayContaining(["bookings", "payments", "languages", "newsletter", "analytics", "orders"]),
    );
  });

  it("blocks notifications without bookings", () => {
    expect(getModuleAvailability("moja-wizytowka", "notifications", new Set()).state).toBe("blocked");
    expect(getModuleAvailability("moja-wizytowka", "notifications", new Set(["bookings"])).state).toBe(
      "available",
    );
    const reconciled = reconcileSelectedExtras("moja-wizytowka", new Set(["notifications"]));
    expect(reconciled.next.has("notifications")).toBe(false);
  });

  it("treats custom package as all modules optional", () => {
    expect(getModuleState(CUSTOM_PROJECT_ID, "bookings", new Set(["bookings"]))).toBe("selected");
    expect(getModuleState(CUSTOM_PROJECT_ID, "payments", new Set())).toBe("available");
  });

  it("lists included ids via helper", () => {
    expect(getIncludedModuleIds("biznes-online")).toEqual(
      expect.arrayContaining(["orders", "payments", "bookings", "languages", "newsletter", "analytics"]),
    );
  });
});

describe("comparison matrix", () => {
  it("matches the local package matrix with no custom/question cells", () => {
    const local = getPackagesForCategory("local-business");
    const byId = Object.fromEntries(local.map((pkg) => [pkg.id, pkg]));

    const expected: Record<string, Array<"included" | "excluded" | "addon">> = {
      website: ["included", "included", "included", "included"],
      expandedOffer: ["excluded", "included", "included", "included"],
      cms: ["excluded", "included", "included", "included"],
      bookings: ["excluded", "excluded", "included", "included"],
      bookingConfirmation: ["excluded", "excluded", "included", "included"],
      notifications: ["excluded", "excluded", "excluded", "excluded"],
      orders: ["excluded", "excluded", "excluded", "included"],
      payments: ["excluded", "excluded", "excluded", "included"],
      newsletter: ["excluded", "excluded", "excluded", "included"],
      analytics: ["excluded", "excluded", "excluded", "included"],
      languages: ["excluded", "excluded", "excluded", "included"],
      shop: ["excluded", "excluded", "excluded", "excluded"],
      accounts: ["excluded", "excluded", "excluded", "excluded"],
      customFeatures: ["addon", "addon", "addon", "addon"],
    };

    const order = ["wizytowka", "profesjonalna-strona", "rezerwacje-online", "biznes-online"] as const;
    for (const key of comparisonFeatureKeys) {
      expect(expected[key]).toBeTruthy();
      expect(order.map((id) => byId[id].comparison[key])).toEqual(expected[key]);
    }

    for (const pkg of local) {
      for (const key of comparisonFeatureKeys) {
        expect(["included", "excluded", "addon"]).toContain(pkg.comparison[key]);
      }
    }
  });

  it("keeps specialist comparison free of question-mark custom cells", () => {
    for (const pkg of getPackagesForCategory("specialists")) {
      for (const key of comparisonFeatureKeys) {
        expect(["included", "excluded", "addon"]).toContain(pkg.comparison[key]);
      }
    }
    expect(getPackageById("moja-marka")?.comparison.shop).toBe("included");
    expect(getPackageById("moja-marka")?.comparison.payments).toBe("excluded");
    expect(getPackageById("moj-gabinet")?.comparison.notifications).toBe("included");
    expect(getPackageById("moja-platforma")?.comparison.customFeatures).toBe("included");
  });
});

describe("offer quote totals", () => {
  it("does not change the total when selecting included modules", () => {
    const base = estimateProjectPrice("moj-gabinet", new Set(), 1);
    const withIncluded = estimateProjectPrice(
      "moj-gabinet",
      new Set(["bookings", "payments", "notifications", "accounts"]),
      1,
    );
    expect(withIncluded?.estimateMin).toBe(base?.estimateMin);
    expect(withIncluded?.estimateMax).toBe(base?.estimateMax);
  });
});

describe("Polish addon pluralization", () => {
  it("formats 1 / 2–4 / 5+ / 12 / 22 correctly", () => {
    expect(formatAddonCountPl(1)).toBe("1 dodatek");
    expect(formatAddonCountPl(2)).toBe("2 dodatki");
    expect(formatAddonCountPl(5)).toBe("5 dodatków");
    expect(formatAddonCountPl(12)).toBe("12 dodatków");
    expect(formatAddonCountPl(22)).toBe("22 dodatki");
  });
});

describe("offer copy fixes", () => {
  it("keeps the Google SEO line on specialist Wizytówka", () => {
    const copy = getOfferCopy("pl");
    expect(copy.packages["moja-wizytowka"].cardBenefits.join(" ")).toContain(
      "Podstawowa optymalizacja widoczności w Google",
    );
    expect(copy.packages["moja-wizytowka"].includes.join(" ")).toContain(
      "Podstawowa optymalizacja widoczności w Google",
    );
  });

  it("does not list SMS as the missing Rezerwacje reminder add-on", () => {
    const copy = getOfferCopy("pl");
    expect(copy.packages["rezerwacje-online"].excludes).toContain("Przypomnienia e-mail");
    expect(copy.packages["rezerwacje-online"].excludes.join(" ")).not.toMatch(/SMS/i);
  });

  it("uses the same video and audio wording on the module and Platforma", () => {
    const copy = getOfferCopy("pl");
    expect(copy.modules.video.label).toContain("wideo i audio");
    expect(copy.packages["moja-platforma"].cardBenefits.join(" ")).toContain("wideo i audio");
    expect(copy.packages["moja-platforma"].includes.join(" ")).toContain("wideo i audio");
  });
});

describe("Projekt na miarę (landing configurator)", () => {
  it("Landing alone is 1 200 – 1 800 zł with no add-ons and no banner", () => {
    const estimate = estimateProjectPrice(CUSTOM_PROJECT_ID, new Set(), 1);
    expect(formatOfferPriceRange("pl", estimate!.estimateMin, estimate!.estimateMax)).toBe(
      "1 200 – 1 800 zł",
    );
    expect(estimate!.extras).toEqual([]);
    expect(getOfferCopy("pl").stickyBar.noExtras).toBe("bez dodatków");
    expect(findCheaperPackageSuggestion(new Set(), 1)).toBeNull();
  });

  it("Landing + Sklep is 4 700 – 6 800 zł, locks Zamówienia, 1 dodatek", () => {
    const selected = new Set<OfferModuleId>(["shop"]);
    const estimate = estimateProjectPrice(CUSTOM_PROJECT_ID, selected, 1);
    expect(formatOfferPriceRange("pl", estimate!.estimateMin, estimate!.estimateMax)).toBe(
      "4 700 – 6 800 zł",
    );
    expect(getModuleAvailability(CUSTOM_PROJECT_ID, "orders", selected).state).toBe("bundled");
    expect(formatAddonCountPl(estimate!.extras.length)).toBe("1 dodatek");
  });

  it("Landing + Zamówienia then Sklep is 4 700 – 6 800 zł, not 6 700 – 10 000", () => {
    const selected = new Set<OfferModuleId>(["orders", "shop"]);
    const estimate = estimateProjectPrice(CUSTOM_PROJECT_ID, selected, 1);
    expect(formatOfferPriceRange("pl", estimate!.estimateMin, estimate!.estimateMax)).toBe(
      "4 700 – 6 800 zł",
    );
    expect(
      formatOfferPriceRange(
        "pl",
        getModulePriceRange(CUSTOM_PROJECT_ID, "shop", selected).minPrice,
        getModulePriceRange(CUSTOM_PROJECT_ID, "shop", selected).maxPrice,
      ),
    ).toBe("1 500 – 1 800 zł");
    expect(formatAddonCountPl(estimate!.extras.length)).toBe("2 dodatki");
    expect(estimate!.estimateMin).not.toBe(6700);
    expect(estimate!.estimateMax).not.toBe(10000);
  });

  it("Landing + Gabinet modules suggests Mój gabinet online", () => {
    const selected = new Set<OfferModuleId>([
      "bookings",
      "payments",
      "accounts",
      "notifications",
    ]);
    const estimate = estimateProjectPrice(CUSTOM_PROJECT_ID, selected, 1);
    expect(formatOfferPriceRange("pl", estimate!.estimateMin, estimate!.estimateMax)).toBe(
      "10 300 – 15 300 zł",
    );
    const suggestion = findCheaperPackageSuggestion(selected, 1);
    expect(suggestion?.packageId).toBe("moj-gabinet");
    expect(formatOfferPriceRange("pl", suggestion!.pathMin, suggestion!.pathMax)).toBe(
      "9 700 – 14 000 zł",
    );
    expect(formatOfferPriceRange("pl", suggestion!.savingMin, suggestion!.savingMax)).toBe(
      "600 – 1 300 zł",
    );
  });

  it("Landing + blog + sklep + konta suggests Moja marka i sklep", () => {
    const selected = new Set<OfferModuleId>(["blog", "shop", "accounts"]);
    const estimate = estimateProjectPrice(CUSTOM_PROJECT_ID, selected, 1);
    expect(formatOfferPriceRange("pl", estimate!.estimateMin, estimate!.estimateMax)).toBe(
      "7 500 – 11 000 zł",
    );
    const suggestion = findCheaperPackageSuggestion(selected, 1);
    expect(suggestion?.packageId).toBe("moja-marka");
    expect(formatOfferPriceRange("pl", suggestion!.pathMin, suggestion!.pathMax)).toBe(
      "7 400 – 10 300 zł",
    );
  });

  it("Landing + Platforma modules suggests Moja platforma, not Gabinet path", () => {
    const selected = new Set<OfferModuleId>([
      "bookings",
      "payments",
      "accounts",
      "notifications",
      "video",
      "chat",
      "visitPackages",
      "customFeatures",
    ]);
    const estimate = estimateProjectPrice(CUSTOM_PROJECT_ID, selected, 1);
    expect(formatOfferPriceRange("pl", estimate!.estimateMin, estimate!.estimateMax)).toBe(
      "20 800 – 34 000 zł",
    );
    const suggestion = findCheaperPackageSuggestion(selected, 1);
    expect(suggestion?.packageId).toBe("moja-platforma");
    expect(formatOfferPriceRange("pl", suggestion!.pathMin, suggestion!.pathMax)).toBe(
      "18 600 – 29 900 zł",
    );
  });

  it("Landing + rezerwacje only has no cheaper-package banner", () => {
    const selected = new Set<OfferModuleId>(["bookings"]);
    const estimate = estimateProjectPrice(CUSTOM_PROJECT_ID, selected, 1);
    expect(formatOfferPriceRange("pl", estimate!.estimateMin, estimate!.estimateMax)).toBe(
      "5 700 – 8 300 zł",
    );
    expect(findCheaperPackageSuggestion(selected, 1)).toBeNull();
  });

  it("Landing + Biznes module set has no cheaper-package banner", () => {
    const selected = new Set<OfferModuleId>([
      "bookings",
      "payments",
      "languages",
      "newsletter",
      "analytics",
      "orders",
    ]);
    const estimate = estimateProjectPrice(CUSTOM_PROJECT_ID, selected, 1);
    expect(formatOfferPriceRange("pl", estimate!.estimateMin, estimate!.estimateMax)).toBe(
      "12 400 – 18 900 zł",
    );
    expect(findCheaperPackageSuggestion(selected, 1)).toBeNull();
  });
});
