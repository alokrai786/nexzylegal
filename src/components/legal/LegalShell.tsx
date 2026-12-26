"use client";
import { createContext, useContext, useState } from "react";
import Link from "next/link";
import { Scale, ShieldAlert, Lock, PhoneCall } from "lucide-react";
import { LANGS, Lang, UI } from "@/lib/i18n";
const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
export const useLang = () => useContext(LangCtx);
export function AppShell({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = UI[lang];
  return (
    <LangCtx.Provider value={{ lang, setLang }}>
      <div className="bg-rose-950 px-4 py-1.5 text-xs text-rose-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-semibold"><PhoneCall className="h-3.5 w-3.5 text-rose-300" /> {t.emergency} • <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="underline">{t.cyber}</a></span>
          <a href="https://nalsa.gov.in" target="_blank" rel="noopener noreferrer" className="font-medium text-amber-200 underline">{t.nalsa}</a>
        </div>
      </div>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
          <Link href="/" className="flex items-center gap-2 font-bold text-slate-900"><Scale className="h-5 w-5 text-blue-900" /><span>nexzylegal</span></Link>
          <nav className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
            <Link href="/rti-generator/">RTI</Link>
            <Link href="/consumer-complaint/">Consumer</Link>
            <Link href="/cheque-bounce-notice/">Sec 138</Link>
            <Link href="/stamp-duty-calculator/">Stamp Duty</Link>
            <Link href="/rent-agreement/">Rent</Link>
            <Link href="/law-transition/">BNS/IPC</Link>
            <Link href="/authority-finder/">Authorities</Link>
          <Link href="/ai-assistant/">AI Assistant</Link><Link href="/document-analyser/">Analyser</Link></nav>
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1">
            {LANGS.map((l) => (
              <button key={l.code} onClick={() => setLang(l.code)} className={`rounded px-2 py-0.5 text-xs font-medium ${lang === l.code ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"}`}>{l.label}</button>
            ))}
          </div>
        </div>
      </header>
      {children}
      <footer className="mt-16 border-t border-slate-200 bg-slate-50 py-8 text-xs text-slate-600">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-950">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <p><strong>BCI Rule 36 &amp; DPDP Act Notice:</strong> {t.disclaimer} <Link href="/disclaimer/" className="underline font-medium">Full Disclaimer</Link> • <Link href="/privacy/" className="underline font-medium">Privacy Policy</Link></p>
          </div>
        </div>
      </footer>
    </LangCtx.Provider>
  );
}
export function PrivacyBadge() {
  return <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800"><Lock className="h-3.5 w-3.5" />100% Privacy-First • Zero Unconsented Data Storage</span>;
}
