import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import crypto from "node:crypto";

const CREDITS: Record<string, number> = { PRO_25: 25, PRO_100: 100 };

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const ts = req.headers.get("x-webhook-timestamp") || "";
    const sig = req.headers.get("x-webhook-signature") || "";
    const expected = crypto.createHmac("sha256", process.env.CASHFREE_SECRET_KEY!).update(ts + rawBody).digest("base64");
    if (sig !== expected) return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    const payload = JSON.parse(rawBody);
    const orderId = payload?.data?.order?.order_id;
    const payStatus = payload?.data?.payment?.payment_status;
    const cfPayId = String(payload?.data?.payment?.cf_payment_id || "");
    if (!orderId) return NextResponse.json({ received: true });

    const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    const { data: order } = await sb.from("cashfree_orders").select("order_id, user_id, plan_code, status").eq("order_id", orderId).maybeSingle();
    if (!order || order.status === "PAID") return NextResponse.json({ received: true, idempotent: true });

    if (payload?.type === "PAYMENT_SUCCESS_WEBHOOK" && payStatus === "SUCCESS") {
      await sb.from("cashfree_orders").update({ status: "PAID", cf_payment_id: cfPayId || null, webhook_payload: payload, paid_at: new Date().toISOString() }).eq("order_id", orderId);
      if (order.user_id) {
        const { data: prof } = await sb.from("profiles").select("credits").eq("id", order.user_id).single();
        await sb.from("profiles").update({ credits: (prof?.credits || 0) + (CREDITS[order.plan_code] || 25) }).eq("id", order.user_id);
      }
    } else if (payload?.type === "PAYMENT_FAILED_WEBHOOK") {
      await sb.from("cashfree_orders").update({ status: "FAILED", webhook_payload: payload }).eq("order_id", orderId);
    }

    return NextResponse.json({ received: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
