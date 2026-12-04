import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Home from "@/pages/Home";
import Impressum from "@/pages/Impressum";
import OfferPage from "@/pages/OfferPage";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import { redirectToGeoLocaleIfNeeded } from "@/lib/geoLocale";
import {
  readPrivacyPreferences,
  type PrivacyPreferences,
} from "@/lib/privacyPreferences";
import "@/styles/background.css";
import "@/styles/icons.css";
import "@/styles/mobile.css";
import "@/styles/neonHero.css";
import "@/styles/scrollAnimation.css";
import "@/styles/tokens.css";
import "@/styles/appTheme.css";
import "@/styles/privacyPolicy.css";

const Analytics = lazy(async () => {
  const module = await import("@vercel/analytics/react");

  return { default: module.Analytics };
});

function usePrivacyPreferences() {
  const [preferences, setPreferences] = useState<PrivacyPreferences>(() => readPrivacyPreferences());

  useEffect(() => {
    const sync = () => setPreferences(readPrivacyPreferences());
    const onChanged = (event: Event) => {
      const detail = (event as CustomEvent<PrivacyPreferences>).detail;
      if (detail) {
        setPreferences(detail);
        return;
      }
      sync();
    };

    window.addEventListener("storage", sync);
    window.addEventListener("pwlo:privacy-preferences-changed", onChanged as EventListener);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pwlo:privacy-preferences-changed", onChanged as EventListener);
    };
  }, []);

  return preferences;
}

export default function App() {
  const preferences = usePrivacyPreferences();
  const [shouldLoadAnalytics, setShouldLoadAnalytics] = useState(false);

  useEffect(() => {
    void redirectToGeoLocaleIfNeeded();
  }, []);

  useEffect(() => {
    if (!preferences.decided || !preferences.analyticsEnabled) {
      setShouldLoadAnalytics(false);
      return;
    }

    const requestIdle = window.requestIdleCallback?.bind(window);

    if (requestIdle) {
      const idleId = requestIdle(() => setShouldLoadAnalytics(true));

      return () => {
        window.cancelIdleCallback?.(idleId);
      };
    }

    const timeoutId = window.setTimeout(() => {
      setShouldLoadAnalytics(true);
    }, 1200);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [preferences.analyticsEnabled, preferences.decided]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/en/privacy-policy" element={<Navigate to="/privacy-policy" replace />} />
        <Route path="/pl/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/de/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/en/impressum" element={<Navigate to="/impressum" replace />} />
        <Route path="/pl/impressum" element={<Impressum />} />
        <Route path="/de/impressum" element={<Impressum />} />
        <Route path="/oferta/*" element={<OfferPage />} />
        <Route path="/pl/oferta/*" element={<OfferPage />} />
        <Route path="/de/oferta/*" element={<OfferPage />} />
        <Route path="/en" element={<Navigate to="/" replace />} />
        <Route path="/en/*" element={<Navigate to="/" replace />} />
        <Route path="/*" element={<Home />} />
      </Routes>
      {shouldLoadAnalytics ? (
        <Suspense fallback={null}>
          <Analytics
            beforeSend={(event) => {
              // Keep analytics free of obvious secret-bearing query params.
              // Always return an absolute URI — relative paths cause Vercel insights 400s.
              try {
                const url = new URL(event.url, window.location.origin);
                ["email", "name", "phone", "token", "code"].forEach((key) => {
                  if (url.searchParams.has(key)) {
                    url.searchParams.delete(key);
                  }
                });
                return { ...event, url: url.toString() };
              } catch {
                return event;
              }
            }}
          />
        </Suspense>
      ) : null}
    </BrowserRouter>
  );
}
