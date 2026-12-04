import { useCallback, useEffect, useState } from "react";

import type { CookiePreferencesCopy } from "@/components/privacy/CookiePreferencesPanel";
import { CookiePreferencesPanel } from "@/components/privacy/CookiePreferencesPanel";
import type { Locale } from "@/i18n/translations";
import {
  OPEN_COOKIE_SETTINGS_EVENT,
  readPrivacyPreferences,
  type PrivacyPreferences,
} from "@/lib/privacyPreferences";

type CookieSettingsModalProps = {
  locale: Locale;
  copy: CookiePreferencesCopy;
  brandTitle: string;
};

export function CookieSettingsModal({ locale, copy, brandTitle }: CookieSettingsModalProps) {
  const [open, setOpen] = useState(false);
  const [preferences, setPreferences] = useState<PrivacyPreferences>(() => readPrivacyPreferences());

  useEffect(() => {
    const handleOpen = () => {
      setPreferences(readPrivacyPreferences());
      setOpen(true);
    };

    const handleChanged = (event: Event) => {
      const detail = (event as CustomEvent<PrivacyPreferences>).detail;
      if (detail) {
        setPreferences(detail);
      }
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
    window.addEventListener("pwlo:privacy-preferences-changed", handleChanged as EventListener);

    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
      window.removeEventListener("pwlo:privacy-preferences-changed", handleChanged as EventListener);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleResolved = useCallback((next: PrivacyPreferences) => {
    setPreferences(next);
    setOpen(false);
  }, []);

  if (!open) {
    return null;
  }

  return (
    <div className="cookie-settings-modal" role="dialog" aria-modal="true" aria-label={copy.title}>
      <button
        className="cookie-settings-modal__backdrop"
        type="button"
        aria-label="Close"
        onClick={() => setOpen(false)}
      />
      <div className="cookie-settings-modal__panel">
        <CookiePreferencesPanel
          locale={locale}
          copy={copy}
          brandTitle={brandTitle}
          initialPreferences={preferences}
          variant="modal"
          classNamePrefix="desktop"
          onResolved={handleResolved}
          onRequestClose={() => setOpen(false)}
        />
      </div>
    </div>
  );
}
