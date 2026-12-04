type ConfirmationLocale = "en" | "pl" | "de";

type ConfirmationInput = {
  name: string;
  projectType: string;
  message: string;
  locale: string;
  siteUrl: string;
  logoUrl: string;
  replyToEmail: string;
};

const BRAND = {
  bg: "#2C4C5C",
  surface: "#3A5C6C",
  accent: "#F3E308",
  muted: "#B8BFC1",
  text: "#F4F7F8",
  textDark: "#2C4C5C",
  card: "#FFFFFF",
  cardText: "#1F2A30",
  cardMuted: "#5A6B74",
  border: "#D7DEE2",
} as const;

function normalizeLocale(locale: string): ConfirmationLocale {
  if (locale.startsWith("pl")) return "pl";
  if (locale.startsWith("de")) return "de";
  return "en";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function firstName(name: string) {
  const part = name.trim().split(/\s+/)[0];
  return part || name.trim();
}

const copyByLocale: Record<
  ConfirmationLocale,
  {
    subject: string;
    preview: string;
    greeting: (name: string) => string;
    thanks: string;
    received: string;
    summaryTitle: string;
    projectLabel: string;
    messageLabel: string;
    nextStepsTitle: string;
    nextSteps: string[];
    cta: string;
    footer: string;
    signOff: string;
  }
> = {
  en: {
    subject: "We received your message — pwlo.dev",
    preview: "Thanks for reaching out. Your enquiry is with Paweł and a reply is on the way.",
    greeting: (name) => `Hi ${name},`,
    thanks: "Thanks for contacting pwlo.dev.",
    received:
      "Your message arrived safely. I’ll review it personally and get back to you as soon as I can — usually within one to two business days.",
    summaryTitle: "Your enquiry",
    projectLabel: "Topic",
    messageLabel: "Message",
    nextStepsTitle: "What happens next",
    nextSteps: [
      "I read your note and check any package or project details you shared.",
      "You receive a personal reply with next steps or clarifying questions.",
      "If useful, we can schedule a short call to align on scope and timing.",
    ],
    cta: "Visit pwlo.dev",
    footer: "You received this confirmation because you submitted the contact form on pwlo.dev. It is a transactional message, not a newsletter.",
    signOff: "— Paweł Jan Włodarczyk · pwlo.dev",
  },
  pl: {
    subject: "Otrzymaliśmy Twoją wiadomość — pwlo.dev",
    preview: "Dziękuję za kontakt. Twoje zapytanie trafiło do Pawła — odpowiem wkrótce.",
    greeting: (name) => `Cześć ${name},`,
    thanks: "Dziękuję za kontakt z pwlo.dev.",
    received:
      "Twoja wiadomość dotarła poprawnie. Przeczytam ją osobiście i odpowiem tak szybko, jak to możliwe — zwykle w ciągu jednego do dwóch dni roboczych.",
    summaryTitle: "Twoje zapytanie",
    projectLabel: "Temat",
    messageLabel: "Wiadomość",
    nextStepsTitle: "Co dalej",
    nextSteps: [
      "Czytam Twoją wiadomość i sprawdzam szczegóły pakietu lub projektu.",
      "Otrzymasz osobistą odpowiedź z kolejnymi krokami lub pytaniami doprecyzowującymi.",
      "Jeśli to pomoże, możemy umówić krótką rozmowę o zakresie i terminie.",
    ],
    cta: "Odwiedź pwlo.dev",
    footer: "Otrzymałeś(-aś) to potwierdzenie, ponieważ wysłałeś(-aś) formularz kontaktowy na pwlo.dev. To wiadomość transakcyjna, nie newsletter.",
    signOff: "— Paweł Jan Włodarczyk · pwlo.dev",
  },
  de: {
    subject: "Wir haben Ihre Nachricht erhalten — pwlo.dev",
    preview: "Danke für Ihre Anfrage. Paweł hat Ihre Nachricht erhalten und meldet sich bald.",
    greeting: (name) => `Hallo ${name},`,
    thanks: "Vielen Dank für Ihre Nachricht an pwlo.dev.",
    received:
      "Ihre Nachricht ist sicher angekommen. Ich lese sie persönlich und melde mich so bald wie möglich — in der Regel innerhalb von ein bis zwei Werktagen.",
    summaryTitle: "Ihre Anfrage",
    projectLabel: "Thema",
    messageLabel: "Nachricht",
    nextStepsTitle: "Nächste Schritte",
    nextSteps: [
      "Ich lese Ihre Nachricht und prüfe Paket- oder Projektdetails.",
      "Sie erhalten eine persönliche Antwort mit nächsten Schritten oder Rückfragen.",
      "Wenn sinnvoll, können wir ein kurzes Gespräch zu Umfang und Timing vereinbaren.",
    ],
    cta: "pwlo.dev besuchen",
    footer: "Sie erhalten diese Bestätigung, weil Sie das Kontaktformular auf pwlo.dev abgeschickt haben. Das ist eine transaktionale Nachricht, kein Newsletter.",
    signOff: "— Paweł Jan Włodarczyk · pwlo.dev",
  },
};

function truncateMessage(message: string, max = 900) {
  const trimmed = message.trim();
  if (trimmed.length <= max) return trimmed;
  return `${trimmed.slice(0, max - 1)}…`;
}

export function buildClientConfirmationEmail(input: ConfirmationInput) {
  const locale = normalizeLocale(input.locale);
  const copy = copyByLocale[locale];
  const name = firstName(input.name);
  const projectType = escapeHtml(input.projectType);
  const message = escapeHtml(truncateMessage(input.message));
  const siteUrl = escapeHtml(input.siteUrl.replace(/\/$/, ""));
  const logoUrl = escapeHtml(input.logoUrl);
  const replyTo = escapeHtml(input.replyToEmail);

  const text = [
    copy.greeting(name),
    "",
    copy.thanks,
    copy.received,
    "",
    `${copy.summaryTitle}:`,
    `${copy.projectLabel}: ${input.projectType}`,
    `${copy.messageLabel}:`,
    truncateMessage(input.message),
    "",
    `${copy.nextStepsTitle}:`,
    ...copy.nextSteps.map((step, index) => `${index + 1}. ${step}`),
    "",
    copy.signOff,
    siteUrl,
    "",
    copy.footer,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <title>${escapeHtml(copy.subject)}</title>
</head>
<body style="margin:0;padding:0;background:${BRAND.bg};font-family:Arial,Helvetica,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
    ${escapeHtml(copy.preview)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${BRAND.bg};padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:${BRAND.card};border-radius:18px;overflow:hidden;border:1px solid ${BRAND.border};">
          <tr>
            <td style="background:linear-gradient(145deg, ${BRAND.bg} 0%, ${BRAND.surface} 100%);padding:28px 28px 24px;border-bottom:4px solid ${BRAND.accent};">
              <a href="${siteUrl}" style="text-decoration:none;display:inline-block;">
                <img src="${logoUrl}" width="180" height="48" alt="pwlo.dev" style="display:block;border:0;outline:none;height:auto;max-width:180px;" />
              </a>
              <!-- Text wordmark fallback when remote images are blocked -->
              <div style="margin-top:16px;font-size:24px;line-height:1;font-weight:700;">
                <span style="color:${BRAND.text};">pwlo</span><span style="color:${BRAND.accent};">.dev</span>
              </div>
              <div style="margin-top:10px;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:${BRAND.muted};">
                Web Development
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:32px 28px 12px;color:${BRAND.cardText};">
              <p style="margin:0 0 16px;font-size:18px;line-height:1.4;font-weight:700;color:${BRAND.textDark};">
                ${escapeHtml(copy.greeting(name))}
              </p>
              <p style="margin:0 0 12px;font-size:16px;line-height:1.6;color:${BRAND.cardText};">
                ${escapeHtml(copy.thanks)}
              </p>
              <p style="margin:0 0 24px;font-size:16px;line-height:1.6;color:${BRAND.cardText};">
                ${escapeHtml(copy.received)}
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F7F9FA;border:1px solid ${BRAND.border};border-radius:14px;">
                <tr>
                  <td style="padding:18px 18px 8px;">
                    <div style="font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:${BRAND.cardMuted};font-weight:700;">
                      ${escapeHtml(copy.summaryTitle)}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style="padding:0 18px 8px;">
                    <div style="font-size:13px;color:${BRAND.cardMuted};">${escapeHtml(copy.projectLabel)}</div>
                    <div style="font-size:15px;color:${BRAND.cardText};font-weight:700;margin-top:2px;">${projectType}</div>
                  </td>
                </tr>
                <tr>
                  <td style="padding:0 18px 18px;">
                    <div style="font-size:13px;color:${BRAND.cardMuted};">${escapeHtml(copy.messageLabel)}</div>
                    <div style="font-size:15px;line-height:1.55;color:${BRAND.cardText};margin-top:4px;white-space:pre-wrap;">${message}</div>
                  </td>
                </tr>
              </table>
              <p style="margin:28px 0 10px;font-size:15px;font-weight:700;color:${BRAND.textDark};">
                ${escapeHtml(copy.nextStepsTitle)}
              </p>
              <ol style="margin:0 0 28px;padding-left:20px;color:${BRAND.cardText};font-size:15px;line-height:1.55;">
                ${copy.nextSteps.map((step) => `<li style="margin-bottom:8px;">${escapeHtml(step)}</li>`).join("")}
              </ol>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 28px;">
                <tr>
                  <td style="border-radius:999px;background:${BRAND.accent};">
                    <a href="${siteUrl}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:700;color:${BRAND.textDark};text-decoration:none;">
                      ${escapeHtml(copy.cta)}
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:0 0 8px;font-size:15px;line-height:1.5;color:${BRAND.cardText};">
                ${escapeHtml(copy.signOff)}
              </p>
              <p style="margin:0;font-size:13px;line-height:1.5;color:${BRAND.cardMuted};">
                <a href="mailto:${replyTo}" style="color:${BRAND.bg};text-decoration:none;">${replyTo}</a>
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 28px 28px;border-top:1px solid ${BRAND.border};background:#F7F9FA;">
              <p style="margin:0;font-size:12px;line-height:1.5;color:${BRAND.cardMuted};">
                ${escapeHtml(copy.footer)}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return {
    subject: copy.subject,
    text,
    html,
  };
}
