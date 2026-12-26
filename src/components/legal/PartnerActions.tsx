import { ExternalLink, Sparkles } from "lucide-react";
const CASHFREE_LINK = process.env.NEXT_PUBLIC_CASHFREE_LINK || "https://cashfree.com";
const OFFERS: Record<string, { title: string; desc: string; cta: string; href: string }> = {
  property: { title: "Compare Home Loan Rates & Save on Stamp Duty Outflow", desc: "Check instant eligibility across major banks for property registration.", cta: "Check Home Loan Offers", href: "https://bankbazaar.com" },
  estamp: { title: "Need Doorstep e-Stamp Paper & Notary Delivery?", desc: "Order non-judicial e-Stamp paper and biometric registration assistance online.", cta: "Order e-Stamp Online", href: "https://nobroker.in" },
  business: { title: "Automate GST Invoicing & Payment Reminders", desc: "Prevent cheque bounces and overdue invoices with automated payment tracking.", cta: "Explore Zoho Books", href: "https://zoho.com" },
  general: { title: "Send via India Post Speed Post (Trackable Proof)", desc: "Always dispatch statutory notices via Speed Post / Registered Post AD.", cta: "Track India Post", href: "https://indiapost.gov.in" }
};
export function PartnerActions({ category = "general" }: { category?: "property" | "estamp" | "business" | "general" }) {
  const o = OFFERS[category];
  return (
    <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/70 p-4 space-y-3">
      <div><div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-blue-900"><Sparkles className="h-3.5 w-3.5" /> Recommended Next Step</div><p className="mt-1 text-sm font-bold text-slate-900">{o.title}</p><p className="text-xs text-slate-600">{o.desc}</p><a href={o.href} target="_blank" rel="noopener noreferrer nofollow sponsored" className="mt-2 inline-flex items-center gap-1 rounded-lg bg-blue-900 px-3 py-1.5 text-xs font-semibold text-white">{o.cta} <ExternalLink className="h-3.5 w-3.5" /></a></div>
      <div className="border-t border-blue-200 pt-3 flex flex-wrap items-center justify-between gap-2"><span className="text-xs text-slate-700">Get Speed Post, e-Stamp &amp; e-Daakhil Filing Checklists</span><a href={CASHFREE_LINK} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white">Download Handbook (Rs. 99)</a></div>
    </div>
  );
}
