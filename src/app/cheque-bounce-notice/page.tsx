"use client";
import { LegalGuide } from "@/components/legal/LegalGuide";
import { GUIDES } from "@/lib/legalGuides";
import { useState } from "react";
import { DocumentPreview } from "@/components/legal/DocumentPreview";
export default function ChequePayage() {
  const [f, setF] = useState({ payee: "", payeeAddr: "", drawer: "", drawerAddr: "", chqNo: "", chqDate: "", amt: "", bank: "", memoDate: "", reason: "Funds Insufficient" });
  const draft = `STATUTORY LEGAL NOTICE UNDER SECTION 138 OF NEGOTIABLE INSTRUMENTS ACT, 1881

Date: ${new Date().toLocaleDateString("en-IN")} | Registered Post AD / Speed Post
To: ${f.drawer || "[Drawer Name]"}, ${f.drawerAddr || "[Drawer Address]"}
From: ${f.payee || "[Payee Name]"}, ${f.payeeAddr || "[Payee Address]"}

Subject: Statutory Demand Notice for dishonour of Cheque No. ${f.chqNo || "[Cheque No.]"} dated ${f.chqDate || "[Date]"} for Rs. ${f.amt || "[Amount]"}/-.

1. You issued Cheque No. ${f.chqNo || "[Cheque No.]"} dated ${f.chqDate || "[Date]"} for Rs. ${f.amt || "[Amount]"}/- drawn on ${f.bank || "[Bank Name]"} towards a legally enforceable debt.
6. The cheque was returned unpaid with remarks "${f.reason}" vide Bank Return Memo dated ${f.memoDate || "[Memo Date]"}.
3. This notice is issued within 30 days of receiving the Return Memo. Pay Rs. ${f.amt || "[Amount]"}/- within 15 days of receipt, failing which criminal proceedings under Section 138 NI Act shall be initiated.

Yours faithfully,
${f.payee || "[Payee Signature & Name]"}`;
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="text-2xl font-bold">Section 138 Cheque Bounce Notice Generator</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-white p-6">
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Payee Name (You)" value={f.payee} onChange={e=>setF({...f,payee:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Payee Address" value={f.payeeAddr} onChange={e=>setF({...f,payeeAddr:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Drawer Name" value={f.drawer} onChange={e=>setF({...f,drawer:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Drawer Address" value={f.drawerAddr} onChange={e=>setF({...f,drawerAddr:e.target.value})} />
          <div className="grid grid-cols-2 gap-3"><input className="rounded-lg border p-2.5 text-sm" placeholder="Cheque No." value={f.chqNo || ""} onChange={e=>setF({...f,chqNo:e.target.value})} /><input type="number" className="rounded-lg border p-2.5 text-sm" placeholder="Amount (₹)" value={f.amt} onChange={e=>setF({...f,amt:e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-3"><input type="date" className="rounded-lg border p-2.5 text-sm" value={f.chqDate} onChange={e=>setF({...f,chqDate:e.target.value})} /><input type="date" className="rounded-lg border p-2.5 text-sm" value={f.memoDate} onChange={e=>setF({...f,memoDate:e.target.value})} /></div>
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Drawee Bank Name" value={f.bank} onChange={e=>setF({...f,bank:e.target.value})} />
          <select className="w-full rounded-lg border p-2.5 text-sm" value={f.reason} onChange={e=>setF({...f,reason:e.target.value})}><option>Funds Insufficient</option><option>Exceeds Arrangement</option><option>Payment Stopped by Drawer</option><option>Account Closed</option></select>
        </div>
        <DocumentPreview title="Section 138 Notice" content={draft} />
      </div>
          <LegalGuide {...GUIDES.sec138} />
    </main>
  );
}
