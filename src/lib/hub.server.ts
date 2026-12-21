// Copies each website lead to the owner's Sites Ops dashboard (all lead sites in one place).
// Never throws and never blocks the customer: a failure only means the dashboard misses a row.
// SITES_OPS_LEADS_URL overrides the endpoint; set it to "off" to stop sending.

const DEFAULT_HUB = "https://dcejfylwmcifildldner.supabase.co/functions/v1/lead-intake";

export async function sendLeadToHub(leadId: string | undefined): Promise<boolean> {
  const url = process.env["SITES_OPS_LEADS_URL"]?.trim() || DEFAULT_HUB;
  if (!leadId || url === "off") return false;
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: l } = await supabaseAdmin
      .from("leads")
      .select("id,created_at,name,phone,email,zip,page,type,status,details")
      .eq("id", leadId)
      .maybeSingle();
    if (!l) return false;
    const details = (l.details ?? {}) as Record<string, unknown>;
    const issue = [
      `${l.type} (${l.status})`,
      ...Object.entries(details)
        .filter(([, v]) => v != null && typeof v !== "object")
        .map(([k, v]) => `${k}: ${String(v)}`),
    ].join("\n").slice(0, 1000);
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        site: "simplesurfacecarpetcleaning.com", external_id: l.id, created_at: l.created_at,
        notify: false, // the team already gets its own alert emails
        name: l.name, phone: l.phone, email: l.email, zip: l.zip, issue, page: l.page,
      }),
      signal: AbortSignal.timeout(4000),
    });
    return r.ok;
  } catch {
    return false;
  }
}
