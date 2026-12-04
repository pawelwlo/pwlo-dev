import { getSupabaseFunctionUrl, isSupabaseConfigured, supabaseAnonKey } from "@/lib/supabase";

export type LeadProjectConfigPayload = {
  enquiryType: "project-configurator";
  customerCategory: string;
  selectedPackage: {
    id: string;
    name: string;
    minPrice?: number;
    maxPrice?: number;
    currency?: string;
  } | null;
  isCustomProject: boolean;
  additionalModules: Array<{
    id: string;
    name: string;
    quantity?: number;
    unitPrice?: number;
    lineTotal?: number;
    priceLabel?: string;
  }>;
  estimateLabel?: string;
  estimateMin?: number;
  estimateMax?: number;
  existingWebsite?: { domain?: string; intent?: string };
  preferredDeadline?: string;
  budgetRange?: string;
  industry?: string;
  company?: string;
  phone?: string;
};

export type LeadSubmissionInput = {
  name: string;
  email: string;
  projectType: string;
  message: string;
  locale: string;
  pageOrigin: string;
  website: string;
  submissionDurationMs: number;
  projectConfig?: LeadProjectConfigPayload;
};

export type LeadRecord = {
  id: string;
  name: string;
  email: string;
  project_type: string;
  message: string;
  locale: string;
  page_origin: string | null;
  submitted_at: string;
  is_spam: boolean;
  spam_reason: string | null;
  alert_sent_at: string | null;
  alert_error: string | null;
  submission_duration_ms: number | null;
  last_activity_at?: string | null;
  converted_to_client?: boolean;
  legal_hold?: boolean;
};

async function parseError(response: Response, fallbackMessage: string) {
  try {
    const data = await response.json();

    if (typeof data?.error === "string" && data.error.length > 0) {
      return data.error;
    }
  } catch {
    return fallbackMessage;
  }

  return fallbackMessage;
}

export async function submitLead(payload: LeadSubmissionInput) {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase is not configured.");
  }

  const response = await fetch(getSupabaseFunctionUrl("submit-lead"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: supabaseAnonKey,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(await parseError(response, "Lead submission failed."));
  }

  return response.json();
}

export async function fetchAdminLeads(adminKey: string) {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase is not configured.");
  }

  const response = await fetch(getSupabaseFunctionUrl("admin-leads"), {
    method: "GET",
    headers: {
      apikey: supabaseAnonKey,
      "x-admin-key": adminKey,
    },
  });

  if (!response.ok) {
    throw new Error(await parseError(response, "Failed to load submissions."));
  }

  const data = await response.json();

  return (data.leads ?? []) as LeadRecord[];
}
