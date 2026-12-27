import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import crypto from "node:crypto";

const PLANS: Record<string, { amount: number; label: string }> = {
  PRO_25: { amount: 149, label: "nexzylegal 25 Credits" },
  PRO_100: { amount: 399, label: "nexzylegal 100 Credits" },
};

export async function POST(req: NextRequest) {
  try {
    const { userId, userEmail, planCode } = await req.json();
    const plan = PLANS[planCode];
    if (!userId || !plan) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

    const isProd = process.env.CASHFREE_ENV === "PRODUCTION";
    const base = isProd ? "https://cashfree.com" : "https://cashfree.com";
    const orderId = `nexzy_${Date.now()}_${crypto.randomBytes(3).toString("hex")}`;

    const res = await fetch(`${base}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-version": "2025-01-01",
        "x-client-id": process.env.CASHFREE_APP_ID!,
        "x-client-secret": process.env.CASHFREE_SECRET_KEY!,
      },
      body: JSON.stringify({
        order_id: orderId,
        order_amount: plan.amount,
        order_currency: "INR",
        customer_details: { customer_id: userId, customer_email: userEmail || "citizen@nexzylegal.com", customer_phone: "9999999999" },
        order_meta: { return_url: "https://nexzylegal.com{order_id}", notify_url: "https://nexzylegal.com" },
        order_note: plan.label,
      }),
    });

    const data = await res.json();
    if (!res.ok) return NextResponse.json({ error: data }, { status: res.status });

    const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    await sb.from("cashfree_orders").insert({ order_id: orderId, user_id: userId, plan_code: planCode, amount_inr: plan.amount, status: "PENDING" });

    return NextResponse.json({ order_id: data.order_id, payment_session_id: data.payment_session_id, env: isProd ? "production" : "sandbox" });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
