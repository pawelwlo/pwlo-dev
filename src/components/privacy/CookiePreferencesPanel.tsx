import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";

import {
  acceptAllPrivacyPreferences,
  getPrivacyPolicyPath,
  rejectOptionalPrivacyPreferences,
  saveCustomPrivacyPreferences,
  type PrivacyPreferences,
} from "@/lib/privacyPreferences";
import type { Locale } from "@/i18n/translations";

export type CookiePreferencesCopy = {
  title: string;
  message: string;
  infoDetail: string;
  moreDetails: string;
  hideDetails: string;
  accept: string;
  decline: string;
  customize: string;
  save: string;
  back: string;
  essentialTitle: string;
  essentialBody: string;
  analyticsTitle: string;
  analyticsBody: string;
  alwaysOn: string;
  privacyPolicy: string;
  privacyPolicyLinkLabel: string;
};

type CookiePreferencesPanelProps = {
  locale: Locale;
  copy: CookiePreferencesCopy;
  brandTitle: string;
  initialPreferences: PrivacyPreferences;
  variant?: "lockscreen" | "modal";
  classNamePrefix?: "os" | "desktop";
  onResolved: (preferences: PrivacyPreferences) => void;
  onRequestClose?: () => void;
};

export function CookiePreferencesPanel({
  locale,
  copy,
  brandTitle,
  initialPreferences,
  variant = "lockscreen",
  classNamePrefix = "os",
  onResolved,
  onRequestClose,
}: CookiePreferencesPanelProps) {
  const [mode, setMode] = useState<"main" | "customize">("main");
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(
    initialPreferences.decided ? initialPreferences.analyticsEnabled : false,
  );
  const analyticsToggleId = useId();
  const detailsId = useId();
  const prefix = classNamePrefix;

  useEffect(() => {
    setAnalyticsEnabled(initialPreferences.decided ? initialPreferences.analyticsEnabled : false);
  }, [initialPreferences]);

  const handleAccept = () => {
    onResolved(acceptAllPrivacyPreferences());
  };

  const handleReject = () => {
    onResolved(rejectOptionalPrivacyPreferences());
  };

  const handleSaveCustom = () => {
    onResolved(saveCustomPrivacyPreferences(analyticsEnabled));
  };

  return (
    <section
      className={`${prefix}-lockscreen-panel${variant === "modal" ? ` ${prefix}-cookie-modal-panel` : ""}`}
      aria-label={brandTitle}
    >
      <div className={`${prefix}-lockscreen-panel-body`}>
        <div className={`${prefix}-lockscreen-panel-copy`}>
          <h2>
            <span className="lockscreen-brand" aria-hidden="true">
              <span className="lockscreen-brand-name">pwlo</span>
              <span className="lockscreen-brand-tld">.dev</span>
            </span>{" "}
            {mode === "customize" ? copy.customize : copy.title}
          </h2>
          <p>{mode === "customize" ? copy.analyticsBody.split("\n\n")[0] : copy.message}</p>
        </div>

        {mode === "main" ? (
          <>
            <div className={`${prefix}-cookie-details`}>
              <button
                type="button"
                className={`${prefix}-cookie-details-toggle`}
                aria-expanded={detailsOpen}
                aria-controls={detailsId}
                onClick={() => setDetailsOpen((current) => !current)}
              >
                {detailsOpen ? copy.hideDetails : copy.moreDetails}
              </button>
              {detailsOpen ? (
                <div id={detailsId} className={`${prefix}-cookie-details-body`}>
                  <p className={`${prefix}-lockscreen-detail`}>{copy.infoDetail}</p>
                  <p className={`${prefix}-cookie-policy-line`}>
                    {copy.privacyPolicy}{" "}
                    <Link to={getPrivacyPolicyPath(locale)}>{copy.privacyPolicyLinkLabel}</Link>
                  </p>
                </div>
              ) : (
                <p className={`${prefix}-cookie-policy-line ${prefix}-cookie-policy-line-compact`}>
                  <Link to={getPrivacyPolicyPath(locale)}>{copy.privacyPolicyLinkLabel}</Link>
                </p>
              )}
            </div>
          </>
        ) : (
          <div className={`${prefix}-cookie-categories`}>
            <div className={`${prefix}-cookie-category`}>
              <div className={`${prefix}-cookie-category-head`}>
                <strong>{copy.essentialTitle}</strong>
                <span className={`${prefix}-cookie-category-badge`}>{copy.alwaysOn}</span>
              </div>
              <p>{copy.essentialBody}</p>
            </div>
            <div className={`${prefix}-cookie-category`}>
              <div className={`${prefix}-cookie-category-head`}>
                <strong>{copy.analyticsTitle}</strong>
                <label className={`${prefix}-cookie-switch`} htmlFor={analyticsToggleId}>
                  <input
                    id={analyticsToggleId}
                    type="checkbox"
                    checked={analyticsEnabled}
                    onChange={(event) => setAnalyticsEnabled(event.target.checked)}
                  />
                  <span className="visually-hidden">{copy.analyticsTitle}</span>
                </label>
              </div>
              <p>{copy.analyticsBody}</p>
            </div>
            <p className={`${prefix}-cookie-policy-line`}>
              {copy.privacyPolicy}{" "}
              <Link to={getPrivacyPolicyPath(locale)}>{copy.privacyPolicyLinkLabel}</Link>
            </p>
          </div>
        )}

        <div className={`${prefix}-lockscreen-actions`}>
          {mode === "main" ? (
            <>
              <button
                className={`${prefix}-lockscreen-button ${prefix}-lockscreen-button-choice`}
                type="button"
                onClick={handleAccept}
              >
                {copy.accept}
              </button>
              <button
                className={`${prefix}-lockscreen-button ${prefix}-lockscreen-button-choice`}
                type="button"
                onClick={handleReject}
              >
                {copy.decline}
              </button>
              <button
                className={`${prefix}-lockscreen-button ${prefix}-lockscreen-button-secondary`}
                type="button"
                onClick={() => setMode("customize")}
              >
                {copy.customize}
              </button>
              {variant === "modal" && onRequestClose ? (
                <button
                  className={`${prefix}-lockscreen-button ${prefix}-lockscreen-button-secondary`}
                  type="button"
                  onClick={onRequestClose}
                >
                  {copy.back}
                </button>
              ) : null}
            </>
          ) : (
            <>
              <button
                className={`${prefix}-lockscreen-button ${prefix}-lockscreen-button-choice`}
                type="button"
                onClick={handleSaveCustom}
              >
                {copy.save}
              </button>
              <button
                className={`${prefix}-lockscreen-button ${prefix}-lockscreen-button-secondary`}
                type="button"
                onClick={() => setMode("main")}
              >
                {copy.back}
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
