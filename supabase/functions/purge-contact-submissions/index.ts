import { corsHeaders } from "../_shared/cors.ts";

declare const Deno: {
  env: {
    get: (name: string) => string | undefined;
  };
  serve: (handler: (request: Request) => Response | Promise<Response>) => void;
};

const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const purgeJobKey = Deno.env.get("CONTACT_PURGE_JOB_KEY") ?? "";

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) {
    return false;
  }

  let mismatch = 0;
  for (let index = 0; index < a.length; index += 1) {
    mismatch |= a.charCodeAt(index) ^ b.charCodeAt(index);
  }
  return mismatch === 0;
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return json({ error: "Method not allowed." }, 405);
  }

  if (!purgeJobKey || !safeEqual(request.headers.get("x-purge-job-key") ?? "", purgeJobKey)) {
    return json({ error: "Unauthorized." }, 401);
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/rpc/purge_expired_contact_submissions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
    },
    body: JSON.stringify({}),
  });

  if (!response.ok) {
    console.error("purge_expired_contact_submissions failed", response.status);
    return json({ error: "Purge job failed." }, 500);
  }

  const payload = await response.json();
  // payload is expected to be aggregate counts only — never log personal data.
  console.log(
    JSON.stringify({
      event: "contact_submissions_purge",
      executed_at: new Date().toISOString(),
      result: payload,
    }),
  );

  return json({ ok: true, result: payload });
});
