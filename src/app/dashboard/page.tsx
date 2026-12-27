"use client";
import { useEffect, useState } from "react";
import Script from "next/script";
import { createBrowserClient } from "@supabase/ssr";

function getSb() {
  const u = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const k = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return u && k ? createBrowserClient(u, k) : null;
}

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [profile, setProfile] = useState<any>(null);
  const [drafts, setDrafts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [paying, setPaying] = useState<string | null>(null);
  useEffect(() => {
    const sb = getSb();
    if (!sb) return;
    sb.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) return;
      setUser(user);
      const [p, d, o] = await Promise.all([
        sb.from("profiles").select("*").eq("id", user.id).single(),
        sb.from("saved_drafts").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
        sb.from("cashfree_orders").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
      ]);
      setProfile(p.data); setDrafts(d.data || []); setOrders(o.data || []);
    });
  }, []);
  const login = async (e: React.FormEvent) => {
    e.preventDefault(); const sb = getSb();
    if (!sb) return setMsg("Missing Supabase config.");
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: `${window.location.origin}/dashboard/` } });
    setMsg(error ? error.message : "Check your email for the login link.");
  };

  const pay = async (planCode: "PRO_25" | "PRO_100") => {
    if (!user) return;
    setPaying(planCode);
    try {
      const r = await fetch("/api/cashfree/order/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId: user.id, userEmail: user.email, planCode }) });
      const d = await r.json();
      if (d.payment_session_id && (window as any).Cashfree) (window as any).Cashfree({ mode: d.env || "production" }).checkout({ paymentSessionId: d.payment_session_id });
    } finally { setPaying(null); }
  };
  if (!user) return (
    <main className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-xl border bg-white p-6 space-y-4 shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">Sign in to nexzylegal Dashboard</h1>
        <p className="text-xs text-slate-600">Save your RTI, Rent Agreement, and Notice drafts plus AI credits.</p>
        <form onSubmit={login} className="space-y-3">
          <input type="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border p-2.5 text-sm" />
          <button type="submit" className="w-full rounded-lg bg-slate-900 py-2.5 text-xs font-semibold text-white">Send Instant Login Link</button>
        </form>
        {msg && <p className="text-xs font-medium text-emerald-700">{msg}</p>}
      </div>
    </main>
  );
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <Script src="https://sdk.cashfree.com/js/v3/cashfree.js" strategy="lazyOnload" />
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-6">
        <div><h1 className="text-2xl font-bold text-slate-900">Citizen Legal Workspace</h1><p className="text-xs text-slate-500">{user.email}</p></div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800">Credits: {profile?.credits ?? 3}</span>
          <button onClick={() => pay("PRO_25")} disabled={!!paying} className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white">{paying === "PRO_25" ? "Opening..." : "+25 Credits (₹149)"}</button>
          <button onClick={() => pay("PRO_100")} disabled={!!paying} className="rounded-lg bg-blue-900 px-3.5 py-2 text-xs font-semibold text-white">{paying === "PRO_100" ? "Opening..." : "+100 Credits (₹399)"}</button>
          <button onClick={async () => { await getSb()?.auth.signOut(); setUser(null); }} className="rounded-lg border px-3 py-2 text-xs text-slate-600">Sign Out</button>
        </div>
      </div>
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-900">Saved Legal Drafts</h2>
        {drafts.length === 0 ? <div className="rounded-xl border border-dashed p-8 text-center text-xs text-slate-500">No cloud-saved drafts yet.</div> : drafts.map((d) => <div key={d.id} className="flex items-center justify-between rounded-xl border bg-white p-4"><div><span className="text-[11px] font-semibold uppercase text-blue-700">{d.tool_slug}</span><h3 className="text-sm font-medium text-slate-900">{d.title}</h3></div><span className="text-xs text-slate-400">{new Date(d.created_at).toLocaleDateString("en-IN")}</span></div>)}
      </section>
      {orders.length > 0 && <section className="space-y-3"><h2 className="text-lg font-semibold text-slate-900">Payment History</h2><div className="rounded-xl border bg-white divide-y text-xs">{orders.map((o) => <div key={o.order_id} className="flex items-center justify-between p-3.5"><span>{o.order_id} • {o.plan_code}</span><span>₹{o.amount_inr} • {o.status}</span></div>)}</div></section>}
    </main>
  );
}
