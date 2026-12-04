export const PRIVACY_PREFERENCES_STORAGE_KEY = "pwlo-privacy-prefs-v1";
export const LEGACY_PRIVACY_ACCEPTED_KEYS = [
  "pwlo-privacy-accepted-v2",
  "pwlo-desktop-privacy-consent",
] as const;

export const OPEN_COOKIE_SETTINGS_EVENT = "pwlo:open-cookie-settings";

/** Current schema version — analytics is never treated as opted-in by default. */
export const PRIVACY_PREFERENCES_VERSION = 2 as const;

export type PrivacyPreferences = {
  version: typeof PRIVACY_PREFERENCES_VERSION;
  /** True once the visitor has saved a preference (Accept / Reject / Customize). */
  decided: boolean;
  /**
   * Explicit opt-in for Vercel Web Analytics.
   * Disabled until the visitor affirmatively enables it.
   */
  analyticsEnabled: boolean;
  decidedAt: string | null;
};

export const defaultPrivacyPreferences: PrivacyPreferences = {
  version: PRIVACY_PREFERENCES_VERSION,
  decided: false,
  analyticsEnabled: false,
  decidedAt: null,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object";
}

function normalizePreferences(record: Record<string, unknown>): PrivacyPreferences | null {
  if (typeof record.decided !== "boolean" || typeof record.analyticsEnabled !== "boolean") {
    return null;
  }

  let decidedAt: string | null;
  if (record.decidedAt === null) {
    decidedAt = null;
  } else if (typeof record.decidedAt === "string") {
    decidedAt = record.decidedAt;
  } else {
    return null;
  }

  // Version 2: trust stored values (written only by explicit Accept / Reject / Customize).
  if (record.version === PRIVACY_PREFERENCES_VERSION) {
    return {
      version: PRIVACY_PREFERENCES_VERSION,
      decided: record.decided,
      analyticsEnabled: record.decided ? record.analyticsEnabled : false,
      decidedAt,
    };
  }

  // Version 1: keep the visitor's saved decision, but never invent consent from defaults.
  // Explicit Accept/Reject/Customize already wrote decided + analyticsEnabled.
  if (record.version === 1) {
    return {
      version: PRIVACY_PREFERENCES_VERSION,
      decided: record.decided,
      analyticsEnabled: record.decided ? record.analyticsEnabled : false,
      decidedAt,
    };
  }

  return null;
}

/**
 * Legacy “accepted” flags only recorded that the notice was dismissed.
 * They must not be treated as analytics opt-in.
 */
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
      version: PRIVACY_PREFERENCES_VERSION,
      decided: true,
      analyticsEnabled: false,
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
      if (isRecord(parsed)) {
        const normalized = normalizePreferences(parsed);
        if (normalized) {
          if (parsed.version !== PRIVACY_PREFERENCES_VERSION) {
            writePrivacyPreferences(normalized);
          }
          return normalized;
        }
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
    const payload: PrivacyPreferences = {
      ...preferences,
      version: PRIVACY_PREFERENCES_VERSION,
      analyticsEnabled: preferences.decided ? preferences.analyticsEnabled : false,
    };
    window.localStorage.setItem(PRIVACY_PREFERENCES_STORAGE_KEY, JSON.stringify(payload));
    for (const key of LEGACY_PRIVACY_ACCEPTED_KEYS) {
      window.localStorage.setItem(key, payload.decided ? "true" : "false");
    }
    window.dispatchEvent(
      new CustomEvent("pwlo:privacy-preferences-changed", { detail: payload }),
    );
  } catch {
    // Ignore quota / private-mode failures; UI still unlocks for the session.
  }
}

export function acceptAllPrivacyPreferences(): PrivacyPreferences {
  const preferences: PrivacyPreferences = {
    version: PRIVACY_PREFERENCES_VERSION,
    decided: true,
    analyticsEnabled: true,
    decidedAt: new Date().toISOString(),
  };
  writePrivacyPreferences(preferences);
  return preferences;
}

export function rejectOptionalPrivacyPreferences(): PrivacyPreferences {
  const preferences: PrivacyPreferences = {
    version: PRIVACY_PREFERENCES_VERSION,
    decided: true,
    analyticsEnabled: false,
    decidedAt: new Date().toISOString(),
  };
  writePrivacyPreferences(preferences);
  return preferences;
}

export function saveCustomPrivacyPreferences(analyticsEnabled: boolean): PrivacyPreferences {
  const preferences: PrivacyPreferences = {
    version: PRIVACY_PREFERENCES_VERSION,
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
