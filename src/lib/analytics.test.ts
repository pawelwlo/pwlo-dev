import { beforeEach, describe, expect, it, vi } from "vitest";

const trackMock = vi.fn();

vi.mock("@vercel/analytics", () => ({
  track: (...args: unknown[]) => trackMock(...args),
}));

import { ANALYTICS_EVENTS, trackAnalyticsEvent } from "@/lib/analytics";
import { PRIVACY_PREFERENCES_STORAGE_KEY } from "@/lib/privacyPreferences";

describe("analytics tracking", () => {
  beforeEach(() => {
    trackMock.mockReset();
    window.localStorage.clear();
  });

  it("does not track before preferences are decided", () => {
    trackAnalyticsEvent(ANALYTICS_EVENTS.contactFormSubmit);
    expect(trackMock).not.toHaveBeenCalled();
  });

  it("tracks after analytics is enabled", () => {
    window.localStorage.setItem(
      PRIVACY_PREFERENCES_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        decided: true,
        analyticsEnabled: true,
        decidedAt: new Date().toISOString(),
      }),
    );

    trackAnalyticsEvent(ANALYTICS_EVENTS.contactEmailClick);
    expect(trackMock).toHaveBeenCalledWith(ANALYTICS_EVENTS.contactEmailClick);
  });
});
