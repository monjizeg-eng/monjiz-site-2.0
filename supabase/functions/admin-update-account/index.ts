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
  const token = authorization.replace(/^Bearer\s+/i, "");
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
  const fullName = typeof input.full_name === "string" ? input.full_name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const password = typeof input.password === "string" ? input.password : "";
  if (!id || !fullName || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return respond(400, { error: "A valid account ID, name, and email are required" });
  }
  if (password && password.length < 8) return respond(400, { error: "Password must be at least 8 characters" });

  const authPatch: { email: string; user_metadata: Record<string, unknown>; password?: string } = {
    email,
    user_metadata: { ...(authData.user.user_metadata || {}), full_name: fullName, name: fullName },
  };
  if (password) authPatch.password = password;

  const { data: updatedAuth, error: updateAuthError } = await adminClient.auth.admin.updateUserById(id, authPatch);
  if (updateAuthError) return respond(400, { error: updateAuthError.message });

  const { error: profileError } = await adminClient.from("profiles").update({ full_name: fullName, email }).eq("id", id);
  if (profileError) return respond(500, { error: "Auth account updated, but profile sync failed. Retry saving the account." });

  return respond(200, { user: { id: updatedAuth.user.id, email: updatedAuth.user.email, full_name: fullName } });
});
