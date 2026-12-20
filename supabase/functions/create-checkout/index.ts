import { admin, caller, cors, json, siteUrl, stripe } from "../_shared/common.ts";

// Starts a $5/month Shop Pass checkout for the signed-in user.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const user = await caller(req);
    if (!user) return json({ error: "Please sign in first." }, 401);
    const price = Deno.env.get("STRIPE_PRICE_ID");
    if (!price) return json({ error: "Shop Pass isn't for sale yet." }, 503);

    const db = admin();
    const { data: prof } = await db.from("profiles").select("stripe_customer_id").eq("id", user.id).single();
    let customer = prof?.stripe_customer_id;
    if (!customer) {
      const c = await stripe("customers", { email: user.email ?? "", "metadata[user_id]": user.id });
      customer = c.id;
      await db.from("profiles").update({ stripe_customer_id: customer, updated_at: new Date().toISOString() }).eq("id", user.id);
    }

    const base = siteUrl() || new URL(req.headers.get("origin") || "https://example.com").origin;
    const session = await stripe("checkout/sessions", {
      mode: "subscription",
      customer,
      client_reference_id: user.id,
      "line_items[0][price]": price,
      "line_items[0][quantity]": "1",
      allow_promotion_codes: "true",
      success_url: base + "/log.html?paid=1",
      cancel_url: base + "/log.html",
    });
    return json({ url: session.url });
  } catch (e) {
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
