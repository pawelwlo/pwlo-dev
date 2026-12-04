import { beforeEach, describe, expect, it } from "vitest";

import {
  PRIVACY_PREFERENCES_STORAGE_KEY,
  acceptAllPrivacyPreferences,
  readPrivacyPreferences,
  rejectOptionalPrivacyPreferences,
  saveCustomPrivacyPreferences,
} from "@/lib/privacyPreferences";

describe("privacyPreferences", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("starts undecided", () => {
    expect(readPrivacyPreferences()).toMatchObject({
      decided: false,
      analyticsEnabled: false,
    });
  });

  it("accept enables analytics preference", () => {
    const prefs = acceptAllPrivacyPreferences();
    expect(prefs.decided).toBe(true);
    expect(prefs.analyticsEnabled).toBe(true);
    expect(JSON.parse(window.localStorage.getItem(PRIVACY_PREFERENCES_STORAGE_KEY) ?? "{}")).toMatchObject({
      decided: true,
      analyticsEnabled: true,
    });
  });

  it("reject disables analytics preference", () => {
    const prefs = rejectOptionalPrivacyPreferences();
    expect(prefs.decided).toBe(true);
    expect(prefs.analyticsEnabled).toBe(false);
  });

  it("custom save stores analytics toggle", () => {
    saveCustomPrivacyPreferences(true);
    expect(readPrivacyPreferences().analyticsEnabled).toBe(true);
    saveCustomPrivacyPreferences(false);
    expect(readPrivacyPreferences().analyticsEnabled).toBe(false);
  });

  it("migrates legacy acceptance keys", () => {
    window.localStorage.setItem("pwlo-privacy-accepted-v2", "true");
    const prefs = readPrivacyPreferences();
    expect(prefs.decided).toBe(true);
    expect(prefs.analyticsEnabled).toBe(true);
  });
});
