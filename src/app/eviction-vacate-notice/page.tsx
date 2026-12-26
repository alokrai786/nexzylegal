"use client";
import { useState } from "react";
import { DocumentPreview } from "@/components/legal/DocumentPreview";
import { LegalGuide } from "@/components/legal/LegalGuide";
import { GUIDES } from "@/lib/legalGuides";
export default function VacatePage() {
  const [f, setF] = useState({ ll: "", llAddr: "", tn: "", prop: "", agDate: "", days: "30", reason: "Expiry of lease period and bona fide personal requirement." });
  const draft = `NOTICE TO QUIT / VACATE RENTED PREMISES (Section 106 TP Act, 1882)\nDate: ${new Date().toLocaleDateString("en-IN")} | By Registered Post AD / Speed Post\nTo: ${f.tn || "[Tenant Name]"}, ${f.prop || "[Property Address]"}\nFrom: ${f.ll || "[Landlord Name]"}, ${f.llAddr || "[Landlord Address]"}\n\n1. You are a monthly tenant at ${f.prop || "[Property Address]"} vide Rent Agreement dated ${f.agDate || "[Date]"}.\n2. Tenancy is hereby terminated due to: ${f.reason}\n3. Hand over peaceful vacant possession and clear utility dues within ${f.days} days, failing which eviction proceedings shall follow.\n\nYours faithfully, ${f.ll || "[Landlord Name]"}`;
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="text-2xl font-bold">Landlord Notice to Vacate Premises (Section 106 TP Act)</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-white p-6">
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Landlord Name" value={f.ll} onChange={(e) => setF({ ...f, ll: e.target.value })} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Landlord Address" value={f.llAddr} onChange={(e) => setF({ ...f, llAddr: e.target.value })} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Tenant Name" value={f.tn} onChange={(e) => setF({ ...f, tn: e.target.value })} />
          <input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Rented Property Address" value={f.prop} onChange={(e) => setF({ ...f, prop: e.target.value })} />
          <div className="grid grid-cols-2 gap-3"><input type="date" className="rounded-lg border p-2.5 text-sm" value={f.agDate} onChange={(e) => setF({ ...f, agDate: e.target.value })} /><select className="rounded-lg border p-2.5 text-sm" value={f.days} onChange={(e) => setF({ ...f, days: e.target.value })}><option value="15">15 Days Notice</option><option value="30">30 Days Notice</option></select></div>
          <textarea rows={3} className="w-full rounded-lg border p-2.5 text-sm" value={f.reason} onChange={(e) => setF({ ...f, reason: e.target.value })} />
        </div>
        <DocumentPreview title="Notice to Vacate Premises" content={draft} partnerCategory="estamp" />
      </div>
      <LegalGuide {...GUIDES.vacate} />
    </main>
  );
}
