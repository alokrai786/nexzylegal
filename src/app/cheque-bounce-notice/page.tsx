"use client";
import { useState } from "react";
import { DocumentPreview } from "@/components/legal/DocumentPreview";
import { LegalGuide } from "@/components/legal/LegalGuide";
import { GUIDES } from "@/lib/legalGuides";
export default function ChequePage() {
  const [f, setF] = useState({ payee: "", payeeAddr: "", drawer: "", drawerAddr: "", chqNo: "", chqDate: "", amt: "", bank: "", memoDate: "", reason: "Funds Insufficient" });
  const draft = `STATUTORY LEGAL NOTICE UNDER SECTION 138 OF NEGOTIABLE INSTRUMENTS ACT, 1881\n\nDate: ${new Date().toLocaleDateString("en-IN")} | Registered Post AD / Speed Post\nTo: ${f.drawer || "[Drawer Name]"}, ${f.drawerAddr || "[Drawer Address]"}\nFrom: ${f.payee || "[Payee Name]"}, ${f.payeeAddr || "[Payee Address]"}\n\nSubject: Statutory Demand Notice for dishonour of Cheque No. ${f.chqNo || "[Cheque No.]"} dated ${f.chqDate || "[Date]"} for Rs. ${f.amt || "[Amount]"}/-.\n\n1. You issued Cheque No. ${f.chqNo || "[Cheque No.]"} dated ${f.chqDate || "[Date]"} for Rs. ${f.amt || "[Amount]"}/- drawn on ${f.bank || "[Bank Name]"} towards a legally enforceable debt.\n2. The cheque was returned unpaid with remarks "${f.reason}" vide Bank Return Memo dated ${f.memoDate || "[Memo Date]"}.\n3. This notice is issued within 30 days of receiving the Return Memo. Pay Rs. ${f.amt || "[Amount]"}/- within 15 days of receipt, failing which criminal proceedings under Section 138 NI Act shall be initiated.\n\nYours faithfully,\n${f.payee || "[Payee Signature & Name]"}`;
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="text-2xl font-bold">Section 138 Cheque Bounce Notice Generator</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-white p-6">
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Payee Full Name (Your Name)</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Name" value={f.payee} onChange={(e) => setF({ ...f, payee: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Payee Postal Address</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Address" value={f.payeeAddr} onChange={(e) => setF({ ...f, payeeAddr: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Drawer Full Name (Accused / Issuer)</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Person / Company who issued cheque" value={f.drawer} onChange={(e) => setF({ ...f, drawer: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Drawer Postal Address</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Drawer Address" value={f.drawerAddr} onChange={(e) => setF({ ...f, drawerAddr: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="mb-1 block text-xs font-medium text-slate-600">Cheque Number</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="6-digit Cheque No." value={f.chqNo} onChange={(e) => setF({ ...f, chqNo: e.target.value })} /></div><div><label className="mb-1 block text-xs font-medium text-slate-600">Cheque Amount (₹)</label><input type="number" className="w-full rounded-lg border p-2.5 text-sm" placeholder="e.g. 150000" value={f.amt} onChange={(e) => setF({ ...f, amt: e.target.value })} /></div></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="mb-1 block text-xs font-medium text-slate-600">Cheque Issue Date</label><input type="date" className="w-full rounded-lg border p-2.5 text-sm" value={f.chqDate} onChange={(e) => setF({ ...f, chqDate: e.target.value })} /></div><div><label className="mb-1 block text-xs font-medium text-slate-600">Bank Return Memo Date</label><input type="date" className="w-full rounded-lg border p-2.5 text-sm" value={f.memoDate} onChange={(e) => setF({ ...f, memoDate: e.target.value })} /></div></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Drawee Bank & Branch Name</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="e.g. SBI, Raj Nagar Branch, Ghaziabad" value={f.bank} onChange={(e) => setF({ ...f, bank: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Dishonour Reason (As per Return Memo)</label><select className="w-full rounded-lg border p-2.5 text-sm" value={f.reason} onChange={(e) => setF({ ...f, reason: e.target.value })}><option>Funds Insufficient</option><option>Exceeds Arrangement</option><option>Payment Stopped by Drawer</option><option>Account Closed</option></select></div>
        </div>
        <DocumentPreview title="Section 138 Notice" content={draft} partnerCategory="business" />
      </div>
      <LegalGuide {...GUIDES.sec138} />
    </main>
  );
}
