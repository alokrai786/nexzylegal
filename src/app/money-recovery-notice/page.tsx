"use client";
import { useState } from "react";
import { DocumentPreview } from "@/components/legal/DocumentPreview";
import { LegalGuide } from "@/components/legal/LegalGuide";
import { GUIDES } from "@/lib/legalGuides";
export default function RecoveryPage() {
  const [f, setF] = useState({ sender: "", sAddr: "", debtor: "", dAddr: "", amt: "", txDate: "", ref: "Friendly Loan / Unpaid Invoice", interest: "12" });
  const draft = `LEGAL NOTICE FOR RECOVERY OF OUTSTANDING DUES\n\nDate: ${new Date().toLocaleDateString("en-IN")} | By Registered Post AD / Speed Post\nTo: ${f.debtor || "[Debtor Name]"}, ${f.dAddr || "[Debtor Address]"}\nFrom: ${f.sender || "[Sender Name]"}, ${f.sAddr || "[Sender Address]"}\n\nSubject: Demand Notice for recovery of Rs. ${f.amt || "[Amount]"}/- along with interest.\n\n1. That on ${f.txDate || "[Transaction Date]"}, you availed ${f.ref} amounting to Rs. ${f.amt || "[Amount]"}/- from me with a promise to repay on demand.\n2. Despite repeated reminders, you have willfully neglected to clear the legally recoverable debt.\n3. You are hereby called upon to pay Rs. ${f.amt || "[Amount]"}/- along with ${f.interest}% p.a. interest within 15 days of receipt of this notice, failing which civil recovery proceedings (including Summary Suit under Order XXXVII CPC, wherever applicable) shall be initiated at your cost.\n\nYours sincerely,\n${f.sender || "[Signature & Name]"}`;
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="text-2xl font-bold">Legal Notice for Money Recovery</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-white p-6">
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Creditor Full Name (Your Name)</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Name" value={f.sender} onChange={(e) => setF({ ...f, sender: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Creditor Postal Address</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Address" value={f.sAddr} onChange={(e) => setF({ ...f, sAddr: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Debtor Full Name (Opposite Party)</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Person / Business owing money" value={f.debtor} onChange={(e) => setF({ ...f, debtor: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Debtor Postal Address</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Debtor Address" value={f.dAddr} onChange={(e) => setF({ ...f, dAddr: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="mb-1 block text-xs font-medium text-slate-600">Principal Due Amount (₹)</label><input type="number" className="w-full rounded-lg border p-2.5 text-sm" placeholder="e.g. 50000" value={f.amt} onChange={(e) => setF({ ...f, amt: e.target.value })} /></div><div><label className="mb-1 block text-xs font-medium text-slate-600">Transaction / Due Date</label><input type="date" className="w-full rounded-lg border p-2.5 text-sm" value={f.txDate} onChange={(e) => setF({ ...f, txDate: e.target.value })} /></div></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Transaction Basis / Reference</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="e.g. Unpaid Invoice #12 / UPI Loan" value={f.ref} onChange={(e) => setF({ ...f, ref: e.target.value })} /></div>
        </div>
        <DocumentPreview title="Money Recovery Legal Notice" content={draft} partnerCategory="business" />
      </div>
      <LegalGuide {...GUIDES.recovery} />
    </main>
  );
}
