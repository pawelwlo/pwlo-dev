import { buildClientConfirmationEmail } from "../_shared/clientConfirmationEmail.ts";
import { corsHeaders } from "../_shared/cors.ts";

declare const Deno: {
  env: {
    get: (name: string) => string | undefined;
  };
  serve: (handler: (request: Request) => Response | Promise<Response>) => void;
};

type LeadProjectConfig = {
  enquiryType?: string;
  customerCategory?: string;
  selectedPackage?: {
    id: string;
    name: string;
    minPrice?: number;
    maxPrice?: number;
    currency?: string;
  } | null;
  isCustomProject?: boolean;
  additionalModules?: Array<{ id: string; name: string }>;
  existingWebsite?: { domain?: string; intent?: string };
  preferredDeadline?: string;
  budgetRange?: string;
  industry?: string;
  company?: string;
  phone?: string;
};

type LeadPayload = {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
  locale?: string;
  pageOrigin?: string;
  website?: string;
  submissionDurationMs?: number;
  projectConfig?: LeadProjectConfig;
};

const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";

const ALLOWED_PACKAGE_IDS = new Set([
  "moja-wizytowka",
  "moja-marka",
  "moj-gabinet",
  "moja-platforma",
  "wizytowka",
  "profesjonalna-strona",
  "rezerwacje-online",
  "biznes-online",
  "custom",
]);

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

function normalize(payload: LeadPayload) {
  return {
    name: String(payload.name ?? "").trim(),
    email: String(payload.email ?? "").trim().toLowerCase(),
    projectType: String(payload.projectType ?? "").trim(),
    message: String(payload.message ?? "").trim(),
    locale: String(payload.locale ?? "en").trim(),
    pageOrigin: String(payload.pageOrigin ?? "").trim(),
    website: String(payload.website ?? "").trim(),
    submissionDurationMs: Number(payload.submissionDurationMs ?? 0),
    projectConfig: payload.projectConfig ?? undefined,
  };
}

function getSpamReason(payload: ReturnType<typeof normalize>) {
  if (payload.website.length > 0) {
    return "honeypot_filled";
  }

  if (payload.submissionDurationMs > 0 && payload.submissionDurationMs < 1200) {
    return "submitted_too_quickly";
  }

  return null;
}

function getValidationError(payload: ReturnType<typeof normalize>) {
  if (payload.name.length < 2) {
    return "Name is too short.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    return "Email is invalid.";
  }

  if (payload.projectType.length < 2) {
    return "Project type is too short.";
  }

  const hasProjectConfig =
    payload.projectConfig?.enquiryType === "project-configurator";

  if (!hasProjectConfig && payload.message.length < 10) {
    return "Message is too short.";
  }

  if (hasProjectConfig && payload.message.length < 10) {
    return "Structured enquiry message is too short.";
  }

  return null;
}

function sanitizeProjectConfig(config: LeadProjectConfig | undefined): LeadProjectConfig | undefined {
  if (!config || config.enquiryType !== "project-configurator") {
    return undefined;
  }

  const pkg = config.selectedPackage;
  const safePackage =
    pkg && ALLOWED_PACKAGE_IDS.has(pkg.id)
      ? {
          id: pkg.id,
          name: String(pkg.name).slice(0, 120),
          minPrice: typeof pkg.minPrice === "number" ? pkg.minPrice : undefined,
          maxPrice: typeof pkg.maxPrice === "number" ? pkg.maxPrice : undefined,
          currency: pkg.currency ? String(pkg.currency).slice(0, 8) : undefined,
        }
      : config.isCustomProject
        ? { id: "custom", name: String(pkg?.name ?? "Custom project").slice(0, 120) }
        : null;

  return {
    enquiryType: "project-configurator",
    customerCategory: String(config.customerCategory ?? "").slice(0, 120),
    selectedPackage: safePackage,
    isCustomProject: Boolean(config.isCustomProject),
    additionalModules: (config.additionalModules ?? [])
      .slice(0, 24)
      .map((item) => ({
        id: String(item.id).slice(0, 64),
        name: String(item.name).slice(0, 120),
      })),
    existingWebsite: config.existingWebsite
      ? {
          domain: config.existingWebsite.domain
            ? String(config.existingWebsite.domain).slice(0, 200)
            : undefined,
          intent: config.existingWebsite.intent
            ? String(config.existingWebsite.intent).slice(0, 120)
            : undefined,
        }
      : undefined,
    preferredDeadline: config.preferredDeadline
      ? String(config.preferredDeadline).slice(0, 120)
      : undefined,
    budgetRange: config.budgetRange ? String(config.budgetRange).slice(0, 120) : undefined,
    industry: config.industry ? String(config.industry).slice(0, 120) : undefined,
    company: config.company ? String(config.company).slice(0, 120) : undefined,
    phone: config.phone ? String(config.phone).slice(0, 64) : undefined,
  };
}

function buildProjectEmailBody(
  payload: ReturnType<typeof normalize>,
  config: LeadProjectConfig,
): string {
  const lines: string[] = [];
  const pkg = config.selectedPackage;

  lines.push("=== Project configurator enquiry ===", "");
  lines.push(`Name: ${payload.name}`);
  lines.push(`Email: ${payload.email}`);
  if (config.company) lines.push(`Company: ${config.company}`);
  if (config.phone) lines.push(`Phone: ${config.phone}`);
  if (config.industry) lines.push(`Industry: ${config.industry}`);
  lines.push("");
  lines.push(`Category: ${config.customerCategory ?? "—"}`);
  lines.push(`Package: ${pkg?.name ?? (config.isCustomProject ? "Custom project" : "—")}`);
  if (pkg?.minPrice !== undefined && pkg?.maxPrice !== undefined) {
    lines.push(
      `Indicative package price (client snapshot, net): ${pkg.minPrice} – ${pkg.maxPrice} ${pkg.currency ?? ""}`.trim(),
    );
  }
  lines.push(`Custom project: ${config.isCustomProject ? "yes" : "no"}`);
  if (config.additionalModules?.length) {
    lines.push("Additional modules:");
    for (const mod of config.additionalModules) {
      lines.push(`  - ${mod.name} (${mod.id})`);
    }
  } else {
    lines.push("Additional modules: none");
  }
  if (config.existingWebsite?.domain || config.existingWebsite?.intent) {
    lines.push("");
    lines.push("Existing website:");
    if (config.existingWebsite.domain) {
      lines.push(`  Domain: ${config.existingWebsite.domain}`);
    }
    if (config.existingWebsite.intent) {
      lines.push(`  Intent: ${config.existingWebsite.intent}`);
    }
  }
  if (config.preferredDeadline) {
    lines.push(`Preferred deadline: ${config.preferredDeadline}`);
  }
  if (config.budgetRange) {
    lines.push(`Budget range: ${config.budgetRange}`);
  }
  lines.push("");
  lines.push("=== Full message (stored) ===", "");
  lines.push(payload.message);
  lines.push("");
  lines.push(`Locale: ${payload.locale}`);
  lines.push(`Page: ${payload.pageOrigin}`);

  return lines.join("\n");
}

function getResendConfig() {
  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  if (!resendApiKey) {
    return null;
  }

  return {
    apiKey: resendApiKey,
    to: Deno.env.get("LEAD_ALERT_TO_EMAIL") ?? "hi@pwlo.dev",
    from: Deno.env.get("LEAD_ALERT_FROM_EMAIL") ?? "onboarding@resend.dev",
    siteUrl: (Deno.env.get("PUBLIC_SITE_URL") ?? "https://pwlo.dev").replace(/\/$/, ""),
  };
}

async function sendResendEmail(input: {
  apiKey: string;
  from: string;
  to: string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${input.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: input.from,
      to: input.to,
      reply_to: input.replyTo,
      subject: input.subject,
      text: input.text,
      html: input.html,
    }),
  });

  if (!response.ok) {
    return { sent: false as const, error: await response.text() };
  }

  return { sent: true as const, error: null };
}

async function sendLeadAlert(payload: ReturnType<typeof normalize>) {
  const config = getResendConfig();

  if (!config) {
    return { sent: false, error: "email_alert_not_configured" };
  }

  const projectConfig = sanitizeProjectConfig(payload.projectConfig);
  const isProject = projectConfig?.enquiryType === "project-configurator";
  const packageName =
    projectConfig?.selectedPackage?.name ??
    (projectConfig?.isCustomProject ? "Indywidualny projekt" : payload.projectType);

  const subject = isProject
    ? `Nowe zapytanie projektowe — ${packageName} — ${payload.name}`
    : `New lead: ${payload.projectType}`;

  const text = isProject && projectConfig
    ? buildProjectEmailBody(payload, projectConfig)
    : [
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Project type: ${payload.projectType}`,
        `Locale: ${payload.locale}`,
        `Page: ${payload.pageOrigin}`,
        "",
        payload.message,
      ].join("\n");

  return sendResendEmail({
    apiKey: config.apiKey,
    from: config.from,
    to: [config.to],
    replyTo: payload.email,
    subject,
    text,
  });
}

async function sendClientConfirmation(payload: ReturnType<typeof normalize>) {
  const config = getResendConfig();

  if (!config) {
    return { sent: false, error: "email_alert_not_configured" };
  }

  const email = buildClientConfirmationEmail({
    name: payload.name,
    projectType: payload.projectType,
    message: payload.message,
    locale: payload.locale,
    siteUrl: config.siteUrl,
    logoUrl: `${config.siteUrl}/email-logo.png`,
    replyToEmail: config.to,
  });

  return sendResendEmail({
    apiKey: config.apiKey,
    from: config.from,
    to: [payload.email],
    replyTo: config.to,
    subject: email.subject,
    text: email.text,
    html: email.html,
  });
}

function getAlertFailureMessage(alertError: string | null) {
  if (!alertError) {
    return "Lead saved, but email delivery failed.";
  }

  if (alertError === "email_alert_not_configured") {
    return "Lead saved, but email delivery is not configured.";
  }

  // Do not forward provider response bodies (may contain internal details).
  return "Lead saved, but email delivery failed.";
}

async function createLead(record: Record<string, unknown>) {
  const response = await fetch(`${supabaseUrl}/rest/v1/contact_submissions?select=id`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      Prefer: "return=representation",
    },
    body: JSON.stringify(record),
  });

  if (!response.ok) {
    return { data: null, error: await response.text() };
  }

  const [data] = await response.json();

  return { data, error: null };
}

async function updateLead(id: string, record: Record<string, unknown>) {
  await fetch(`${supabaseUrl}/rest/v1/contact_submissions?id=eq.${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
    },
    body: JSON.stringify(record),
  });
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return json({ error: "Method not allowed." }, 405);
  }

  const payload = normalize(await request.json() as LeadPayload);
  payload.projectConfig = sanitizeProjectConfig(payload.projectConfig);
  const spamReason = getSpamReason(payload);

  if (spamReason) {
    await createLead({
      name: payload.name || "Spam submission",
      email: payload.email || "spam@example.com",
      project_type: payload.projectType || "spam",
      message: payload.message || "",
      locale: payload.locale,
      page_origin: payload.pageOrigin || null,
      website: payload.website || null,
      submission_duration_ms: payload.submissionDurationMs || null,
      is_spam: true,
      spam_reason: spamReason,
      alert_error: "skipped_for_spam",
    });

    return json({ ok: true });
  }

  const validationError = getValidationError(payload);

  if (validationError) {
    return json({ error: validationError }, 400);
  }

  const { data, error } = await createLead({
      name: payload.name,
      email: payload.email,
      project_type: payload.projectType,
      message: payload.message,
      locale: payload.locale,
      page_origin: payload.pageOrigin || null,
      website: null,
      submission_duration_ms: payload.submissionDurationMs || null,
      is_spam: false,
      spam_reason: null,
    });

  if (error || !data) {
    return json({ error: "Failed to save lead." }, 500);
  }

  const alertResult = await sendLeadAlert(payload);

  if (!alertResult.sent) {
    await updateLead(data.id, {
      alert_sent_at: null,
      alert_error: alertResult.error,
    });

    return json({
      error: getAlertFailureMessage(alertResult.error),
      id: data.id,
    }, 502);
  }

  const confirmationResult = await sendClientConfirmation(payload);

  await updateLead(data.id, {
    alert_sent_at: new Date().toISOString(),
    alert_error: confirmationResult.sent
      ? null
      : `client_confirmation_failed:${confirmationResult.error === "email_alert_not_configured" ? confirmationResult.error : "provider_error"}`,
  });

  // Lead + owner alert succeeded. Confirmation failure must not surface as a false form error.
  if (!confirmationResult.sent) {
    console.error("client confirmation email failed");
  }

  return json({
    ok: true,
    id: data.id,
    confirmationSent: confirmationResult.sent,
  });
});