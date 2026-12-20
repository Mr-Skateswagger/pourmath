import { admin, caller, cors, json, siteUrl, stripe } from "../_shared/common.ts";

// Opens Stripe's billing page so a subscriber can update their card or cancel.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const user = await caller(req);
    if (!user) return json({ error: "Please sign in first." }, 401);
    const { data: prof } = await admin().from("profiles").select("stripe_customer_id").eq("id", user.id).single();
    if (!prof?.stripe_customer_id) return json({ error: "No subscription found." }, 404);
    const base = siteUrl() || new URL(req.headers.get("origin") || "https://example.com").origin;
    const s = await stripe("billing_portal/sessions", { customer: prof.stripe_customer_id, return_url: base + "/log.html" });
    return json({ url: s.url });
  } catch (e) {
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
