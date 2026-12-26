"use client";
import { LegalGuide } from "@/components/legal/LegalGuide";
import { GUIDES } from "@/lib/legalGuides";
import { useState } from "react";
import { DocumentPreview } from "@/components/legal/DocumentPreview";
export default function RentPage() {
  const [f, setF] = useState({ city: "Ghaziabad, Uttar Pradesh", ll: "", llAddr: "", tn: "", tnAddr: "", prop: "", rent: "18000", dep: "36000", start: "", notice: "1" });
  const draft = `RESIDENTIAL RENT AGREEMENT (11 MONTHS)

Executed at ${f.city} on ${new Date().toLocaleDateString("en-IN")} BETWEEN:
LESSOR (Landlord): ${f.ll || "[Landlord Name]"}, ${f.llAddr || "[Landlord Address]"}
AND
LESSQE (Tenant): ${f.tn || "[Tenant Name]"}, ${f.tnAddr || "[Tenant Permanent Address]"}

Premises: ${f.prop || "[Rented Property Address]"}

1. TENURE: 11 months commencing from ${f.start || "[Start Date]"}.
2. RENT: Rs. ${f.rent}/- per month payable by the 7th of each month.
3. SECURITY DEPOSIT: Rs. ${f.dep}/- (interest-free, refundable on handover).
4. NOTICE PERIOD: ${f.notice} month()s prior written notice by either party.

LESSOR: _______________ (${f.ll || "Name"})
LESSQE: ________________ (${f.tn || "Name"})
WITNESS 1: _____________ | WITNESS 2: _____________`;
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="text-2xl font-bold">11-Month Rent Agreement Builder</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-white p-6">
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="City & State" value={f.city} onChange={e=>setF({...f,city:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Landlord Name" value={f.ll} onChange={e=>setF({...f,ll:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Landlord Address" value={f.llAddr} onChange={e=>setF({...f,llAddr:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Tenant Name" value={f.tn} onChange={e=>setF({...f,tn:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Tenant Address" value={f.tnAddr} onChange={e=>setF({...f,tnAddr:e.target.value})} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Rented Property Address" value={f.prop} onChange={e=>setF({...f,prop:e.target.value})} />
          <div className="grid grid-cols-3 gap-2"><input type="number" className="rounded-lg border p-2.5 text-sm" placeholder="Rent (₹)" value={f.rent} onChange={e=>setF({...f,rent:e.target.value})} /><input type="number" className="rounded-lg border p-2.5 text-sm" placeholder="Deposit (₹)" value={f.dep} onChange={e=>setF({...f,dep:e.target.value})} /><input type="date" className="rounded-lg border p-2.5 text-sm" value={f.start} onChange={e=>setF({...f,start:e.target.value})} /></div>
        </div>
        <DocumentPreview title="11 Month Rent Agreement" content={draft} />
      </div>
          <LegalGuide {...GUIDES.rent} />
    </main>
  );
}
