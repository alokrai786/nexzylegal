import Link from "next/link";
import { Scale, ShieldAlert, Lock } from "lucide-react";
export function PrivacyBadge() {
  return <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800"><Lock className="h-3.5 w-3.5" />100% Browser-Only • Zero Server Storage</span>;
}
export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900"><Scale className="h-5 w-5 text-blue-900" /><span>nexzylegal</span></Link>
        <nav className="hidden gap-5 text-xs font-medium text-slate-600 md:flex">
          <Link href="/rti-generator/">RTI</Link><Link href="/consumer-complaint/">Consumer</Link><Link href="/cheque-bounce-notice/">Sec 138</Link><Link href="/stamp-duty-calculator/">Stamp Duty</Link><Link href="/rent-agreement/">Rent Agreement</Link>
        <Link href="/money-recovery-notice/">Recovery</Link><Link href="/affidavit-generator/">Affidavit</Link></nav>
      </div>
    </header>
  );
}
export function LegalDisclaimer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 py-8 text-xs text-slate-600">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-950">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <p><strong>Legal Awareness Disclaimer (BCI Rule 36 Compliant):</strong> nexzylegal is a self-help document formatter, not a law firm. It does not solicit legal work, give legal advice, or create an advocate-client relationship. Verify state stamp rates and deadlines with a qualified advocate before filing. <Link href="/disclaimer/" className="underline font-medium">Full Disclaimer</Link> • <Link href="/privacy/" className="underline font-medium">Privacy Policy</Link></p>
        </div>
      </div>
    </footer>
  );
}
