"use client";
import { useState } from "react";
import { DocumentPreview } from "@/components/legal/DocumentPreview";
import { LegalGuide } from "@/components/legal/LegalGuide";
import { GUIDES } from "@/lib/legalGuides";
export default function RentPage() {
  const [f, setF] = useState({ city: "Ghaziabad, Uttar Pradesh", ll: "", llAddr: "", tn: "", tnAddr: "", prop: "", rent: "18000", dep: "36000", start: "", notice: "1" });
  const draft = `RESIDENTIAL RENT AGREEMENT (11 MONTHS)\n\nExecuted at ${f.city} on ${new Date().toLocaleDateString("en-IN")} BETWEEN:\nLESSOR (Landlord): ${f.ll || "[Landlord Name]"}, ${f.llAddr || "[Landlord Address]"}\nAND\nLESSEE (Tenant): ${f.tn || "[Tenant Name]"}, ${f.tnAddr || "[Tenant Permanent Address]"}\n\nPremises: ${f.prop || "[Rented Property Address]"}\n\n1. TENURE: 11 months commencing from ${f.start || "[Start Date]"}.\n2. RENT: Rs. ${f.rent}/- per month payable by the 7th of each month.\n3. SECURITY DEPOSIT: Rs. ${f.dep}/- (interest-free, refundable on handover).\n4. NOTICE PERIOD: ${f.notice} month(s) prior written notice by either party.\n\nLESSOR: ___________________ (${f.ll || "Name"})\nLESSEE: ___________________ (${f.tn || "Name"})\nWITNESS 1: _______________ | WITNESS 2: _______________`;
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="text-2xl font-bold">11-Month Rent Agreement Builder</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-white p-6">
          <div><label className="mb-1 block text-xs font-medium text-slate-600">City & State of Execution</label><input className="w-full rounded-lg border p-2.5 text-sm" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Landlord Full Name</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Owner Name" value={f.ll} onChange={(e) => setF({ ...f, ll: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Landlord Postal Address</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Owner Address" value={f.llAddr} onChange={(e) => setF({ ...f, llAddr: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Tenant Full Name</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Tenant Name" value={f.tn} onChange={(e) => setF({ ...f, tn: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Tenant Permanent Address</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Tenant Permanent Address" value={f.tnAddr} onChange={(e) => setF({ ...f, tnAddr: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Rented Property Complete Address</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Flat / House No., Society, City" value={f.prop} onChange={(e) => setF({ ...f, prop: e.target.value })} /></div>
          <div className="grid grid-cols-3 gap-3"><div><label className="mb-1 block text-xs font-medium text-slate-600">Monthly Rent (₹)</label><input type="number" className="w-full rounded-lg border p-2.5 text-sm" value={f.rent} onChange={(e) => setF({ ...f, rent: e.target.value })} /></div><div><label className="mb-1 block text-xs font-medium text-slate-600">Security Deposit (₹)</label><input type="number" className="w-full rounded-lg border p-2.5 text-sm" value={f.dep} onChange={(e) => setF({ ...f, dep: e.target.value })} /></div><div><label className="mb-1 block text-xs font-medium text-slate-600">Agreement Start Date</label><input type="date" className="w-full rounded-lg border p-2.5 text-sm" value={f.start} onChange={(e) => setF({ ...f, start: e.target.value })} /></div></div>
        </div>
        <DocumentPreview title="11 Month Rent Agreement" content={draft} partnerCategory="estamp" />
      </div>
      <LegalGuide {...GUIDES.rent} />
    </main>
  );
}
