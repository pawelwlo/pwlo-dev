import { beforeEach, describe, expect, it } from "vitest";

import {
  PRIVACY_PREFERENCES_STORAGE_KEY,
  PRIVACY_PREFERENCES_VERSION,
  acceptAllPrivacyPreferences,
  readPrivacyPreferences,
  rejectOptionalPrivacyPreferences,
  saveCustomPrivacyPreferences,
} from "@/lib/privacyPreferences";

describe("privacyPreferences", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("first visit: analytics disabled and undecided", () => {
    expect(readPrivacyPreferences()).toMatchObject({
      version: PRIVACY_PREFERENCES_VERSION,
      decided: false,
      analyticsEnabled: false,
    });
  });

  it("accept optional analytics: analytics enabled", () => {
    const prefs = acceptAllPrivacyPreferences();
    expect(prefs.decided).toBe(true);
    expect(prefs.analyticsEnabled).toBe(true);
    expect(JSON.parse(window.localStorage.getItem(PRIVACY_PREFERENCES_STORAGE_KEY) ?? "{}")).toMatchObject({
      version: PRIVACY_PREFERENCES_VERSION,
      decided: true,
      analyticsEnabled: true,
    });
  });

  it("reject optional analytics: analytics disabled", () => {
    const prefs = rejectOptionalPrivacyPreferences();
    expect(prefs.decided).toBe(true);
    expect(prefs.analyticsEnabled).toBe(false);
  });

  it("withdraw consent: analytics disabled", () => {
    acceptAllPrivacyPreferences();
    expect(readPrivacyPreferences().analyticsEnabled).toBe(true);
    rejectOptionalPrivacyPreferences();
    expect(readPrivacyPreferences()).toMatchObject({
      decided: true,
      analyticsEnabled: false,
    });
  });

  it("page reload: saved explicit preference is respected", () => {
    saveCustomPrivacyPreferences(true);
    expect(readPrivacyPreferences().analyticsEnabled).toBe(true);
    saveCustomPrivacyPreferences(false);
    expect(readPrivacyPreferences().analyticsEnabled).toBe(false);
  });

  it("legacy acceptance keys: no automatic analytics opt-in", () => {
    window.localStorage.setItem("pwlo-privacy-accepted-v2", "true");
    const prefs = readPrivacyPreferences();
    expect(prefs.decided).toBe(true);
    expect(prefs.analyticsEnabled).toBe(false);
  });

  it("version-1 explicit accept is preserved", () => {
    window.localStorage.setItem(
      PRIVACY_PREFERENCES_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        decided: true,
        analyticsEnabled: true,
        decidedAt: "2026-01-01T00:00:00.000Z",
      }),
    );
    expect(readPrivacyPreferences()).toMatchObject({
      version: PRIVACY_PREFERENCES_VERSION,
      decided: true,
      analyticsEnabled: true,
    });
  });

  it("version-1 decided with analytics false stays false", () => {
    window.localStorage.setItem(
      PRIVACY_PREFERENCES_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        decided: true,
        analyticsEnabled: false,
        decidedAt: "2026-01-01T00:00:00.000Z",
      }),
    );
    expect(readPrivacyPreferences().analyticsEnabled).toBe(false);
  });
});
