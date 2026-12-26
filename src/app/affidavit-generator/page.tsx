"use client";
import { useState } from "react";
import { DocumentPreview } from "@/components/legal/DocumentPreview";
import { LegalGuide } from "@/components/legal/LegalGuide";
import { GUIDES } from "@/lib/legalGuides";
export default function AffidavitPage() {
  const [f, setF] = useState({ name: "", parent: "", age: "30", addr: "", place: "Ghaziabad, Uttar Pradesh", purpose: "Address Proof / Name Correction", stmt: "1. That I am a citizen of India and the permanent resident of the above-mentioned address.\n2. That the facts stated herein are true for the purpose of official record verification." });
  const draft = `AFFIDAVIT / SELF-DECLARATION\n(To be printed on Non-Judicial e-Stamp Paper of Rs. 10 / Rs. 50 / Rs. 100)\n\nI, ${f.name || "[Deponent Full Name]"}, S/o, D/o, W/o ${f.parent || "[Father/Spouse Name]"}, aged about ${f.age} years, residing at ${f.addr || "[Full Postal Address]"}, do hereby solemnly affirm and declare on oath as under:\n\nSubject: Affidavit for ${f.purpose}\n\n${f.stmt}\n\nDEPONENT\n\nVERIFICATION:\nVerified at ${f.place} on this ${new Date().toLocaleDateString("en-IN")} that the contents of this affidavit are true and correct to the best of my knowledge and belief, and nothing material has been concealed therefrom.\n\nDEPONENT`;
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="text-2xl font-bold">General Affidavit Formatter (e-Stamp Ready)</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-white p-6">
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Deponent Full Name</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Full Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
          <div className="grid grid-cols-3 gap-3"><div className="col-span-2"><div><label className="mb-1 block text-xs font-medium text-slate-600">Father / Spouse Name</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Parent or Spouse Name" value={f.parent} onChange={(e) => setF({ ...f, parent: e.target.value })} /></div></div><div><label className="mb-1 block text-xs font-medium text-slate-600">Age (Years)</label><input type="number" className="w-full rounded-lg border p-2.5 text-sm" value={f.age} onChange={(e) => setF({ ...f, age: e.target.value })} /></div></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Residential Postal Address</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Full Address" value={f.addr} onChange={(e) => setF({ ...f, addr: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Place of Verification (City, State)</label><input className="w-full rounded-lg border p-2.5 text-sm" value={f.place} onChange={(e) => setF({ ...f, place: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Affidavit Purpose / Subject</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="e.g. Gap Year / Lost Document" value={f.purpose} onChange={(e) => setF({ ...f, purpose: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Declaration Statements</label><textarea rows={4} className="w-full rounded-lg border p-2.5 text-sm" value={f.stmt} onChange={(e) => setF({ ...f, stmt: e.target.value })} /></div>
        </div>
        <DocumentPreview title="General Affidavit" content={draft} partnerCategory="estamp" />
      </div>
      <LegalGuide {...GUIDES.affidavit} />
    </main>
  );
}
