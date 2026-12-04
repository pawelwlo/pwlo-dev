import { Link } from "react-router-dom";

import { getImpressumPath } from "@/data/legalController";
import type { Locale } from "@/i18n/translations";
import { getPrivacyPolicyPath, openCookieSettings } from "@/lib/privacyPreferences";

type SiteFooterProps = {
  locale: Locale;
  builtWith: string;
  privacyLabel: string;
  impressumLabel: string;
  cookieSettingsLabel: string;
  variant?: "default" | "desktop";
};

export function SiteFooter({
  locale,
  builtWith,
  privacyLabel,
  impressumLabel,
  cookieSettingsLabel,
  variant = "default",
}: SiteFooterProps) {
  return (
    <footer className={`home-footer${variant === "desktop" ? " home-footer--desktop" : ""}`}>
      <span className="home-footer-copy">© 2026 Paweł Jan Włodarczyk</span>
      <span className="home-footer-meta">{builtWith}</span>
      <span className="home-footer-links">
        <Link className="home-footer-link" to={getPrivacyPolicyPath(locale)}>
          {privacyLabel}
        </Link>
        <Link className="home-footer-link" to={getImpressumPath(locale)}>
          {impressumLabel}
        </Link>
        <button className="home-footer-link" type="button" onClick={openCookieSettings}>
          {cookieSettingsLabel}
        </button>
      </span>
      <span className="home-footer-brand" aria-label="pwlo.dev">
        <span className="home-footer-brand-name">pwlo</span>
        <span className="home-footer-brand-tld">.dev</span>
      </span>
    </footer>
  );
}
