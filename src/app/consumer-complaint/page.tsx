"use client";
import { LegalGuide } from "@/components/legal/LegalGuide";
import { GUIDES } from "@/lib/legalGuides";
import { useState } from "react";
import { DocumentPreview } from "@/components/legal/DocumentPreview";
export default function ConsumerPage() {
  const [f, setF] = useState({ name: "", addr: "", co: "", coAddr: "", inv: "", date: "", amt: "", comp: "", desc: "Defective product / deficiency in service." });
  const draft = `LEGAL NOTICE UNDER SECTION 35 OF CONSUMER PROTECTION ACT, 2019

Date: ${new Date().toLocaleDateString("en-IN")}
To, Grievance Officer / MD, ${f.co || "[Company Name]"}, ${f.coAddr || "[Company Address]"}
From: ${f.name || "[Your Name]"}, ${f.addr || "[Your Address]"}

Subject: Deficiency in Service / Unfair Trade Practice (Invoice ${f.inv || "[Invoice No.]"} dated ${f.date || "[Date]"}).

1. I purchased goods/services for Rs. ${f.amt || "[Amount]"}/- and am a Consumer under Section 2(7) of CPA, 2019.
2. Deficiency details: ${f.desc}
3. You are called upon to refund/replace Rs. ${f.amt || "[Amount]"}/- plus Rs. ${f.comp || "[Compensation Amount]"}/- compensation within 15 days, failing which a ormal complaint will be filed on e-Daakhil.

Yours sincerely,
${f.name || "[Signature & Name]"}`;
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="text-2xl font-bold">Consumer Complaint & Legal Notice (CPA 2019)</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-white p-6">
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Name" value={f.name} onChange={e=>setF({...f,name:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Address" value={f.addr} onChange={e=>setF({...f,addr:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Company Name" value={f.co} onChange={e=>setF({...f,co:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Company Address" value={f.coAddr} onChange={e=>setF({...f,coAddr:e.target.value})} />
          <div className="grid grid-cols-2 gap-3"><input className="rounded-lg border p-2.5 text-sm" placeholder="Invoice No." value={f.inv} onChange={e=>setF({...f,inv:e.target.value})} /><input type="date" className="rounded-lg border p-2.5 text-sm" value={f.date} onChange={e=>setF({...f,date:e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-3"><input type="number" className="rounded-lg border p-2.5 text-sm" placeholder="Amount Paid (₹)" value={f.amt} onChange={e=>setF({...f,amt:e.target.value})} /><input type="number" className="rounded-lg border p-2.5 text-sm" placeholder="Compensation (₹)" value={f.comp} onChange={e=>setF({...f,comp:e.target.value})} /></div>
          <textarea rows={4} className="w-full rounded-lg border p-2.5 text-sm" value={f.desc} onChange={e=>setF({...f,desc:e.target.value})} />
        </div>
        <DocumentPreview title="Consumer Legal Notice" content={draft} />
      </div>
          <LegalGuide {...GUIDES.consumer} />
    </main>
  );
}
