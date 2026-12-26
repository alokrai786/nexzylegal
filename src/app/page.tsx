"use client";
import Link from "next/link";
import { FileText, Scale, AlertCircle, Calculator, Home, ArrowRight, ShieldCheck, MapPin } from "lucide-react";
import { PrivacyBadge, useLang } from "@/components/legal/LegalShell";
import { UI } from "@/lib/i18n";
const TOOLS = [
  { title: "RTI Application Generator", desc: "Section 6(1) Right to Information draft with Rs. 10 IPO / BPL exemption formatting.", href: "/rti-generator/", badge: "RTI Act, 2005", icon: FileText },
  { title: "Consumer Complaint Drafter", desc: "Pre-litigation legal notice formatted for e-Daakhil consumer commissions.", href: "/consumer-complaint/", badge: "CPA, 2019", icon: Scale },
  { title: "Section 138 Cheque Bounce Notice", desc: "15-day statutory demand notice within 30 days of Bank Return Memo receipt.", href: "/cheque-bounce-notice/", badge: "NI Act, 1881", icon: AlertCircle },
  { title: "UP & India Stamp Duty Calculator", desc: "Calculate stamp duty (including UP women rebate) and registration fees.", href: "/stamp-duty-calculator/", badge: "Stamp Acts", icon: Calculator },
  { title: "11-Month Rent Agreement Builder", desc: "Residential rent agreement ready for printing on e-Stamp paper.", href: "/rent-agreement/", badge: "Property Law", icon: Home },
  { title: "Money Recovery Legal Notice", desc: "15-day formal demand notice for unpaid invoices, loans, or security deposits.", href: "/money-recovery-notice/", badge: "Order 37 CPC", icon: Scale },
  { title: "General Affidavit Formatter", desc: "Self-declaration affidavit for address proof, name change, or lost documents.", href: "/affidavit-generator/", badge: "Oaths Act", icon: FileText },
  { title: "Notice to Vacate Premises", desc: "Section 106 TP Act landlord notice to terminate tenancy and recover possession.", href: "/eviction-vacate-notice/", badge: "TP Act, 1882", icon: Home },
  { title: "BNS / BNSS / BSA vs. IPC Mapper", desc: "Check 1 July 2024 cutoff applicability and compare old vs. new criminal sections.", href: "/law-transition/", badge: "BNS 2023", icon: ShieldCheck },
  { title: "Indian Legal Authority Finder", desc: "Locate State SLSA/DLSA legal aid, Cyber Cell, Consumer Commission & e-Stamp portals.", href: "/authority-finder/", badge: "Directory", icon: MapPin },
  { title: "AI Legal Awareness Assistant", desc: "Multilingual BNS/IPC date-aware legal guidance in English, Hindi, Telugu & Bengali.", href: "/ai-assistant/", badge: "AI Guide", icon: ShieldCheck },
  { title: "Legal Document & Notice Analyser", desc: "Scan notices and contracts for missing limitation dates, jurisdiction & arbitration traps.", href: "/document-analyser/", badge: "Risk Scan", icon: FileText },
];
export default function HomePage() {
  const { lang } = useLang();
  const t = UI[lang];
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10">
      <section className="rounded-2xl bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-8 text-white sm:p-12">
        <PrivacyBadge />
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">{t.heroTitle}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">{t.heroSub}</p>
      </section>
      <section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => { const Icon = tool.icon; return (
          <Link key={tool.href} href={tool.href} className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-400">
            <div><div className="flex items-center justify-between"><span className="rounded-lg bg-slate-100 p-2 text-slate-900"><Icon className="h-5 w-5" /></span><span className="rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">{tool.badge}</span></div><h2 className="mt-4 text-lg font-bold text-slate-900">{tool.title}</h2><p className="mt-2 text-sm text-slate-600">{tool.desc}</p></div>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-900">Open Tool <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </Link>
        ); })}
      </section>
    </main>
  );
}
