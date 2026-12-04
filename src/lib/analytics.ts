import { track } from "@vercel/analytics";

import { readPrivacyPreferences } from "@/lib/privacyPreferences";

export const ANALYTICS_EVENTS = {
  contactFormSubmit: "contact_form_submit",
  contactFormError: "contact_form_error",
  contactEmailClick: "contact_email_click",
  contactPhoneClick: "contact_phone_click",
  contactWhatsappClick: "contact_whatsapp_click",
  contactLinkedinClick: "contact_linkedin_click",
} as const;

type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];

/**
 * Fire a Vercel Analytics custom event without personal data.
 * No-ops when analytics is disabled in privacy preferences.
 */
export function trackAnalyticsEvent(
  name: AnalyticsEventName,
  data?: Record<string, string | number | boolean | null>,
) {
  const preferences = readPrivacyPreferences();
  if (!preferences.decided || !preferences.analyticsEnabled) {
    return;
  }

  try {
    if (data) {
      track(name, data);
      return;
    }

    track(name);
  } catch {
    // Analytics must never break primary UI flows.
  }
}

export function trackContactFormSubmit() {
  trackAnalyticsEvent(ANALYTICS_EVENTS.contactFormSubmit);
}

export function trackContactFormError() {
  trackAnalyticsEvent(ANALYTICS_EVENTS.contactFormError);
}
