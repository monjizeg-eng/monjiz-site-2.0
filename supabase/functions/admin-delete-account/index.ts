import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function respond(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (request.method !== "POST") return respond(405, { error: "Method not allowed" });

  const authorization = request.headers.get("Authorization") || "";
  const token = authorization.toLowerCase().startsWith("bearer ") ? authorization.slice(7).trim() : authorization.trim();
  if (!token) return respond(401, { error: "Authentication required" });

  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey) return respond(500, { error: "Server configuration is incomplete" });

  const adminClient = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: authData, error: authError } = await adminClient.auth.getUser(token);
  if (authError || !authData.user) return respond(401, { error: "Invalid session" });

  const { data: actor, error: actorError } = await adminClient
    .from("profiles")
    .select("role,status,deleted_at")
    .eq("id", authData.user.id)
    .maybeSingle();
  if (actorError || actor?.role !== "admin" || actor.status !== "approved" || actor.deleted_at) {
    return respond(403, { error: "Administrator access required" });
  }

  let input: Record<string, unknown>;
  try { input = await request.json(); } catch { return respond(400, { error: "Invalid JSON body" }); }
  const id = typeof input.id === "string" ? input.id : "";
  if (!id) return respond(400, { error: "A valid account ID is required" });
  if (id === authData.user.id) return respond(400, { error: "You cannot delete your own account from this panel" });

  const { data: target, error: targetError } = await adminClient
    .from("profiles")
    .select("id,role")
    .eq("id", id)
    .maybeSingle();
  if (targetError) return respond(500, { error: "Could not load the account" });
  if (!target) return respond(404, { error: "Account not found" });

  if (target.role === "admin") {
    const { count, error: countError } = await adminClient
      .from("profiles")
      .select("id", { count: "exact", head: true })
      .eq("role", "admin")
      .eq("status", "approved")
      .is("deleted_at", null);
    if (countError) return respond(500, { error: "Could not verify administrator access" });
    if ((count || 0) <= 1) return respond(409, { error: "The last active administrator cannot be deleted" });
  }

  const { error: deleteError } = await adminClient.auth.admin.deleteUser(id);
  if (deleteError) return respond(400, { error: deleteError.message });

  const { error: auditError } = await adminClient.from("admin_account_audit_log").insert({
    actor_id: authData.user.id,
    target_profile_id: null,
    action: "account_permanently_deleted",
    details: { role: target.role },
  });
  if (auditError) console.error("Account was deleted but its audit event could not be recorded", auditError);

  return respond(200, { deleted: true });
});
