"use client";
import { LegalGuide } from "@/components/legal/LegalGuide";
import { GUIDES } from "@/lib/legalGuides";
import { useState } from "react";
import { DocumentPreview } from "@/components/legal/DocumentPreview";
export default function RecoveryPage() {
  const [f, setF] = useState({ sender: "", sAddr: "", debtor: "", dAddr: "", amt: "", txDate: "", ref: "Friendly Loan / Unpaid Invoice", interest: "12" });
  const draft = `LEGAL NOTICE FOR RECOVERY OF OUTSTANDING DUES\n\nDate: ${new Date().toLocaleDateString("en-IN")} | By Registered Post AD / Speed Post\nTo: ${f.debtor || "[Debtor Name]"}, ${f.dAddr || "[Debtor Address]"}\nFrom: ${f.sender || "[Sender Name]"}, ${f.sAddr || "[Sender Address]"}\n\nSubject: Demand Notice for recovery of Rs. ${f.amt || "[Amount]"}/- along with interest.\n\n1. That on ${f.txDate || "[Transaction Date]"}, you availed ${f.ref} amounting to Rs. ${f.amt || "[Amount]"}/- from me with a promise to repay on demand.\n2. Despite repeated reminders, you have willfully neglected to clear the legally recoverable debt.\n3. You are hereby called upon to pay Rs. ${f.amt || "[Amount]"}/- along with ${f.interest}% p.a. interest within 15 days of receipt of this notice, failing which civil recovery proceedings (including Summary Suit under Order XXXVII CPC, wherever applicable) shall be initiated at your cost.\n\nYours sincerely,\n${f.sender || "[Signature & Name]"}`;
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="text-2xl font-bold">Legal Notice for Money Recovery</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-white p-6">
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Name (Creditor)" value={f.sender} onChange={(e) => setF({ ...f, sender: e.target.value })} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Address" value={f.sAddr} onChange={(e) => setF({ ...f, sAddr: e.target.value })} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Debtor Name" value={f.debtor} onChange={(e) => setF({ ...f, debtor: e.target.value })} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Debtor Address" value={f.dAddr} onChange={(e) => setF({ ...f, dAddr: e.target.value })} />
          <div className="grid grid-cols-2 gap-3"><input type="number" className="w-full rounded-lg border p-2.5 text-sm" placeholder="Principal Due (Rs.)" value={f.amt} onChange={(e) => setF({ ...f, amt: e.target.value })} /><input type="date" className="w-full rounded-lg border p-2.5 text-sm" value={f.txDate} onChange={(e) => setF({ ...f, txDate: e.target.value })} /></div>
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Transaction Basis (e.g. Unpaid Invoice #12)" value={f.ref} onChange={(e) => setF({ ...f, ref: e.target.value })} />
        </div>
        <DocumentPreview title="Money Recovery Legal Notice" content={draft} />
      </div>
          <LegalGuide {...GUIDES.recovery} />
    </main>
  );
}
