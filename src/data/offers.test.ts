import { describe, expect, it } from "vitest";

import {
  CUSTOM_PROJECT_ID,
  PACKAGE_INCLUDED_MODULES,
  estimateProjectPrice,
  getBillableExtras,
  getIncludedModuleIds,
  getModuleAvailability,
  getModuleState,
  getPackageById,
  reconcileSelectedExtras,
} from "@/data/offers";

describe("offer module resolution", () => {
  it("uses centralized package→add-on mapping", () => {
    expect(PACKAGE_INCLUDED_MODULES["moja-wizytowka"]).toEqual([]);
    expect(PACKAGE_INCLUDED_MODULES["moja-marka"]).toEqual([
      "shop",
      "payments",
      "accounts",
      "blog",
    ]);
    expect(PACKAGE_INCLUDED_MODULES["moj-gabinet"]).toEqual([
      "bookings",
      "payments",
      "notifications",
      "accounts",
    ]);
    expect(PACKAGE_INCLUDED_MODULES["moja-platforma"]).toEqual([
      "chat",
      "video",
      "payments",
      "accounts",
      "bookings",
    ]);
  });

  it("attaches includedModuleIds from the central map", () => {
    const gabinet = getPackageById("moj-gabinet");
    expect(gabinet?.includedModuleIds).toEqual(PACKAGE_INCLUDED_MODULES["moj-gabinet"]);
    expect(gabinet?.includedModuleIds).not.toContain("blog");
    expect(gabinet?.includedModuleIds).not.toContain("shop");
  });

  it("returns included state for modules in package", () => {
    const extras = new Set<"shop">(["shop"]);
    expect(getModuleState("moj-gabinet", "bookings", extras)).toBe("included");
    expect(getModuleState("moj-gabinet", "shop", extras)).toBe("selected");
    expect(getModuleState("moj-gabinet", "video", extras)).toBe("available");
    expect(getModuleState("moja-marka", "blog", new Set())).toBe("included");
    expect(getModuleState("moja-platforma", "chat", new Set())).toBe("included");
    expect(getModuleState("moja-platforma", "video", new Set())).toBe("included");
  });

  it("bundles payments when shop is selected", () => {
    const extras = new Set<"shop" | "payments">(["shop", "payments"]);
    expect(getModuleAvailability(null, "payments", extras).state).toBe("bundled");
    expect(getModuleAvailability(null, "payments", extras).bundledBy).toBe("shop");
    const reconciled = reconcileSelectedExtras(null, extras);
    expect(reconciled.next.has("payments")).toBe(false);
    expect(reconciled.next.has("shop")).toBe(true);
  });

  it("keeps notifications available when bookings is selected", () => {
    const extras = new Set<"bookings">(["bookings"]);
    expect(getModuleState(null, "notifications", extras)).toBe("available");
  });

  it("treats custom package as all modules optional", () => {
    const extras = new Set<"bookings">(["bookings"]);
    expect(getModuleState(CUSTOM_PROJECT_ID, "bookings", extras)).toBe("selected");
    expect(getModuleState(CUSTOM_PROJECT_ID, "payments", new Set())).toBe("available");
    expect(getModuleState(CUSTOM_PROJECT_ID, "chat", new Set())).toBe("available");
  });

  it("lists included ids via helper", () => {
    expect(getIncludedModuleIds("biznes-online")).toEqual(
      expect.arrayContaining(["shop", "payments", "bookings", "languages", "blog"]),
    );
  });

  it("estimates package + extras without double counting", () => {
    const extras = new Set<"shop" | "newsletter" | "payments">(["shop", "newsletter", "payments"]);
    const estimate = estimateProjectPrice("moja-wizytowka", extras, 1);
    expect(estimate).not.toBeNull();
    // shop 3500 + newsletter 800; payments bundled by shop
    expect(estimate?.extrasTotal).toBe(4300);
    expect(estimate?.estimateMin).toBe(2000 + 4300);
    expect(estimate?.estimateMax).toBe(2500 + 4300);
    expect(getBillableExtras("moja-wizytowka", extras, 1).map((item) => item.id)).toEqual([
      "shop",
      "newsletter",
    ]);
  });

  it("multiplies language quantity in estimate", () => {
    const extras = new Set<"languages">(["languages"]);
    const estimate = estimateProjectPrice("moja-wizytowka", extras, 2);
    expect(estimate?.extrasTotal).toBe(1800);
    expect(estimate?.estimateMin).toBe(3800);
  });

  it("returns null estimate for custom project", () => {
    expect(estimateProjectPrice(CUSTOM_PROJECT_ID, new Set(["newsletter"]), 1)).toBeNull();
  });
});
