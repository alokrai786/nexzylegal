"use client";
import { useState } from "react";
import { DocumentPreview } from "@/components/legal/DocumentPreview";
import { LegalGuide } from "@/components/legal/LegalGuide";
import { GUIDES } from "@/lib/legalGuides";
export default function ConsumerPage() {
  const [f, setF] = useState({ name: "", addr: "", co: "", coAddr: "", inv: "", date: "", amt: "", comp: "", desc: "Defective product / deficiency in service." });
  const draft = `LEGAL NOTICE UNDER SECTION 35 OF CONSUMER PROTECTION ACT, 2019\n\nDate: ${new Date().toLocaleDateString("en-IN")}\nTo, Grievance Officer / MD, ${f.co || "[Company Name]"}, ${f.coAddr || "[Company Address]"}\nFrom: ${f.name || "[Your Name]"}, ${f.addr || "[Your Address]"}\n\nSubject: Deficiency in Service / Unfair Trade Practice (Invoice ${f.inv || "[Invoice No.]"} dated ${f.date || "[Date]"}).\n\n1. I purchased goods/services for Rs. ${f.amt || "[Amount Paid]"}/- and am a Consumer under Section 2(7) of CPA, 2019.\n2. Deficiency details: ${f.desc}\n3. You are called upon to refund/replace Rs. ${f.amt || "[Amount Paid]"}/- plus Rs. ${f.comp || "[Compensation Amount]"}/- compensation within 15 days, failing which a formal complaint will be filed on e-Daakhil.\n\nYours sincerely,\n${f.name || "[Signature & Name]"}`;
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="text-2xl font-bold">Consumer Complaint & Legal Notice (CPA 2019)</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-white p-6">
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Complainant Full Name</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Full Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Complainant Postal Address</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Full Address" value={f.addr} onChange={(e) => setF({ ...f, addr: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Company / Opposite Party Name</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Seller / Brand / Service Provider" value={f.co} onChange={(e) => setF({ ...f, co: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Company Registered Address</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Company Address" value={f.coAddr} onChange={(e) => setF({ ...f, coAddr: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="mb-1 block text-xs font-medium text-slate-600">Invoice / Order Number</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="e.g. INV-2026-01" value={f.inv} onChange={(e) => setF({ ...f, inv: e.target.value })} /></div><div><label className="mb-1 block text-xs font-medium text-slate-600">Purchase / Transaction Date</label><input type="date" className="w-full rounded-lg border p-2.5 text-sm" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></div></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="mb-1 block text-xs font-medium text-slate-600">Amount Paid (₹)</label><input type="number" className="w-full rounded-lg border p-2.5 text-sm" placeholder="e.g. 25000" value={f.amt} onChange={(e) => setF({ ...f, amt: e.target.value })} /></div><div><label className="mb-1 block text-xs font-medium text-slate-600">Compensation Amount (₹)</label><input type="number" className="w-full rounded-lg border p-2.5 text-sm" placeholder="e.g. 10000" value={f.comp} onChange={(e) => setF({ ...f, comp: e.target.value })} /></div></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Grievance / Deficiency Description</label><textarea rows={4} className="w-full rounded-lg border p-2.5 text-sm" value={f.desc} onChange={(e) => setF({ ...f, desc: e.target.value })} /></div>
        </div>
        <DocumentPreview title="Consumer Legal Notice" content={draft} />
      </div>
      <LegalGuide {...GUIDES.consumer} />
    </main>
  );
}
