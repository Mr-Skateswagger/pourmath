import { admin, stripe } from "../_shared/common.ts";

// Stripe calls this when a subscription starts, renews, changes or ends.
// It checks Stripe's signature itself, so it runs without a sign-in token.

async function verify(payload: string, header: string, secret: string) {
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = parts["t"];
  const sigs = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || !sigs.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false; // 5-minute replay window
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(t + "." + payload));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return sigs.some((s) => s.length === hex.length && [...s].reduce((d, c, i) => d | (c.charCodeAt(0) ^ hex.charCodeAt(i)), 0) === 0);
}

async function saveSubscription(sub: any) {
  const end = sub.current_period_end ?? sub.items?.data?.[0]?.current_period_end ?? null;
  await admin()
    .from("profiles")
    .update({
      sub_status: sub.status,
      current_period_end: end ? new Date(end * 1000).toISOString() : null,
      updated_at: new Date().toISOString(),
    })
    .eq("stripe_customer_id", sub.customer);
}

Deno.serve(async (req) => {
  const secret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
  if (!secret) return new Response("not configured", { status: 503 });
  const payload = await req.text();
  if (!(await verify(payload, req.headers.get("stripe-signature") || "", secret))) {
    return new Response("bad signature", { status: 400 });
  }
  const event = JSON.parse(payload);
  const obj = event.data?.object;
  try {
    if (event.type === "checkout.session.completed" && obj?.mode === "subscription") {
      // Link the Stripe customer to the person who checked out, then record the subscription.
      if (obj.client_reference_id && obj.customer) {
        await admin().from("profiles").update({ stripe_customer_id: obj.customer }).eq("id", obj.client_reference_id);
      }
      if (obj.subscription) await saveSubscription(await stripe("subscriptions/" + obj.subscription, {}, "GET"));
    } else if (event.type?.startsWith("customer.subscription.")) {
      await saveSubscription(obj);
    }
    return new Response("ok");
  } catch (e) {
    console.error(e);
    return new Response("error", { status: 500 }); // Stripe will retry
  }
});
