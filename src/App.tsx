import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "@/pages/Home";
import OfferPage from "@/pages/OfferPage";
import { redirectToGeoLocaleIfNeeded } from "@/lib/geoLocale";
import "@/styles/background.css";
import "@/styles/icons.css";
import "@/styles/mobile.css";
import "@/styles/neonHero.css";
import "@/styles/scrollAnimation.css";
import "@/styles/tokens.css";
import "@/styles/appTheme.css";

const Analytics = lazy(async () => {
  const module = await import("@vercel/analytics/react");

  return { default: module.Analytics };
});

export default function App() {
  const [shouldLoadAnalytics, setShouldLoadAnalytics] = useState(false);

  useEffect(() => {
    void redirectToGeoLocaleIfNeeded();
  }, []);

  useEffect(() => {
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
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/oferta/*" element={<OfferPage />} />
        <Route path="/pl/oferta/*" element={<OfferPage />} />
        <Route path="/de/oferta/*" element={<OfferPage />} />
        <Route path="/*" element={<Home />} />
      </Routes>
      {shouldLoadAnalytics ? (
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
      ) : null}
    </BrowserRouter>
  );
}