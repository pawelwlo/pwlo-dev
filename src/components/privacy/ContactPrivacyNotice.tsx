import { Link } from "react-router-dom";

import type { Locale } from "@/i18n/translations";
import { getPrivacyPolicyPath } from "@/lib/privacyPreferences";

type ContactPrivacyNoticeProps = {
  locale: Locale;
  beforeLink: string;
  linkLabel: string;
  afterLink: string;
};

export function ContactPrivacyNotice({
  locale,
  beforeLink,
  linkLabel,
  afterLink,
}: ContactPrivacyNoticeProps) {
  return (
    <p className="contact-privacy-notice">
      {beforeLink}
      <Link to={getPrivacyPolicyPath(locale)}>{linkLabel}</Link>
      {afterLink}
    </p>
  );
}
