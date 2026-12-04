export const PRIVACY_PREFERENCES_STORAGE_KEY = "pwlo-privacy-prefs-v1";
export const LEGACY_PRIVACY_ACCEPTED_KEYS = [
  "pwlo-privacy-accepted-v2",
  "pwlo-desktop-privacy-consent",
] as const;

export const OPEN_COOKIE_SETTINGS_EVENT = "pwlo:open-cookie-settings";

export type PrivacyPreferences = {
  version: 1;
  /** True once the visitor has saved a preference (Accept / Reject / Customize). */
  decided: boolean;
  /**
   * Privacy preference for Vercel Web Analytics.
   * Vercel Web Analytics does not set cookies; this opt-in gates the script as a
   * privacy control, not as ePrivacy storage consent for cookies.
   */
  analyticsEnabled: boolean;
  decidedAt: string | null;
};

export const defaultPrivacyPreferences: PrivacyPreferences = {
  version: 1,
  decided: false,
  analyticsEnabled: false,
  decidedAt: null,
};

function isPrivacyPreferences(value: unknown): value is PrivacyPreferences {
  if (!value || typeof value !== "object") {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    record.version === 1 &&
    typeof record.decided === "boolean" &&
    typeof record.analyticsEnabled === "boolean" &&
    (record.decidedAt === null || typeof record.decidedAt === "string")
  );
}

function migrateLegacyAcceptance(): PrivacyPreferences | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const accepted = LEGACY_PRIVACY_ACCEPTED_KEYS.some(
      (key) => window.localStorage.getItem(key) === "true",
    );

    if (!accepted) {
      return null;
    }

    return {
      version: 1,
      decided: true,
      analyticsEnabled: true,
      decidedAt: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function readPrivacyPreferences(): PrivacyPreferences {
  if (typeof window === "undefined") {
    return { ...defaultPrivacyPreferences };
  }

  try {
    const raw = window.localStorage.getItem(PRIVACY_PREFERENCES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (isPrivacyPreferences(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Fall through to legacy migration.
  }

  const migrated = migrateLegacyAcceptance();
  if (migrated) {
    writePrivacyPreferences(migrated);
    return migrated;
  }

  return { ...defaultPrivacyPreferences };
}

export function writePrivacyPreferences(preferences: PrivacyPreferences) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(PRIVACY_PREFERENCES_STORAGE_KEY, JSON.stringify(preferences));
    for (const key of LEGACY_PRIVACY_ACCEPTED_KEYS) {
      window.localStorage.setItem(key, preferences.decided ? "true" : "false");
    }
    window.dispatchEvent(
      new CustomEvent("pwlo:privacy-preferences-changed", { detail: preferences }),
    );
  } catch {
    // Ignore quota / private-mode failures; UI still unlocks for the session.
  }
}

export function acceptAllPrivacyPreferences(): PrivacyPreferences {
  const preferences: PrivacyPreferences = {
    version: 1,
    decided: true,
    analyticsEnabled: true,
    decidedAt: new Date().toISOString(),
  };
  writePrivacyPreferences(preferences);
  return preferences;
}

export function rejectOptionalPrivacyPreferences(): PrivacyPreferences {
  const preferences: PrivacyPreferences = {
    version: 1,
    decided: true,
    analyticsEnabled: false,
    decidedAt: new Date().toISOString(),
  };
  writePrivacyPreferences(preferences);
  return preferences;
}

export function saveCustomPrivacyPreferences(analyticsEnabled: boolean): PrivacyPreferences {
  const preferences: PrivacyPreferences = {
    version: 1,
    decided: true,
    analyticsEnabled,
    decidedAt: new Date().toISOString(),
  };
  writePrivacyPreferences(preferences);
  return preferences;
}

export function openCookieSettings() {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}

export function getPrivacyPolicyPath(locale: "en" | "pl" | "de" = "en") {
  if (locale === "en") {
    return "/privacy-policy";
  }

  return `/${locale}/privacy-policy`;
}
