"use client";
import { LegalGuide } from "@/components/legal/LegalGuide";
import { GUIDES } from "@/lib/legalGuides";
import { useState } from "react";
import { DocumentPreview } from "@/components/legal/DocumentPreview";
export default function RTIPage() {
  const [f, setF] = useState({ dept: "", addr: "", name: "", userAddr: "", phone: "", bpl: false, ipo: "", q: "1. Please provide certified copy of..." });
  const draft = `APPLICATION UNDER SECTION 6(1) OF THE RTI ACT, 2005

To,
The Public Information Officer (PIO),
${f.dept || "[Department Name]"}
${f.addr || "[Department Address]"}

Date: ${new Date().toLocaleDateString("en-IN")}
Subject: Request for Information under Section 6(1) of RTI Act, 2005.

Sir/Madam,

I, ${f.name || "[Applicant Name]"}, a citizen of India residing at ${f.userAddr || "[Your Address]"}, request the following information:

${f.q}

FEE / EXEMPTION: ${f.bpl ? "BPL Category - Fee Exempt under Section 7(5) proviso (BPL card enclosed)." : `Rs. 10/- enclosed via IPO / Receipt No.: ${f.ipo || "[Enter IPO No.]"}`}

Kindly furnish the information within 30 days under Section 7(1).

Yours faithfully,
${f.name || "[Signature & Name]"}
Mobile: ${f.phone || "[Phone]"}`;
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="text-2xl font-bold">RTI Application Generator (Section 6(1))</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-white p-6">
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Department Name" value={f.dept} onChange={e=>setF({...f,dept:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Department Address" value={f.addr} onChange={e=>setF({...f,addr:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Full Name" value={f.name} onChange={e=>setF({...f,name:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Address" value={f.userAddr} onChange={e=>setF({...f,userAddr:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Mobile Number" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.bpl} onChange={e=>setF({...f,bpl:e.target.checked})} />BRL Category (Fee Exempt)</label>
          {!f.bpl && <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Rs. 10 IPO/Receipt No." value={f.ipo} onChange={e=>setF({...f,ipo:e.target.value})} />}
          <textarea rows={4} className="w-full rounded-lg border p-2.5 text-sm" value={f.q} onChange={e=>setF({...f,q:e.target.value})} />
        </div>
        <DocumentPreview title="RTI Application" content={draft} />
      </div>
          <LegalGuide {...GUIDES.rti} />
    </main>
  );
}
