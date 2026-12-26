"use client";
import { useState } from "react";
import { DocumentPreview } from "@/components/legal/DocumentPreview";
import { LegalGuide } from "@/components/legal/LegalGuide";
import { GUIDES } from "@/lib/legalGuides";
export default function RTIPage() {
  const [f, setF] = useState({ dept: "", addr: "", name: "", userAddr: "", phone: "", bpl: false, ipo: "", q: "1. Please provide certified copy of..." });
  const draft = `APPLICATION UNDER SECTION 6(1) OF THE RTI ACT, 2005\n\nTo,\nThe Public Information Officer (PIO),\n${f.dept || "[Department Name]"}\n${f.addr || "[Department Address]"}\n\nDate: ${new Date().toLocaleDateString("en-IN")}\nSubject: Request for Information under Section 6(1) of RTI Act, 2005.\n\nSir/Madam,\n\nI, ${f.name || "[Applicant Name]"}, a citizen of India residing at ${f.userAddr || "[Your Address]"}, request the following information:\n\n${f.q}\n\nFEE / EXEMPTION: ${f.bpl ? "BPL Category - Fee Exempt under Section 7(5) proviso (BPL card enclosed)." : `Rs. 10/- enclosed via IPO / Receipt No.: ${f.ipo || "[Enter IPO No.]"}`}\n\nKindly furnish the information within 30 days under Section 7(1).\n\nYours faithfully,\n${f.name || "[Signature & Name]"}\nMobile: ${f.phone || "[Phone]"}`;
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="text-2xl font-bold">RTI Application Generator (Section 6(1))</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-white p-6">
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Department / Public Authority Name</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="e.g. Municipal Corporation" value={f.dept} onChange={(e) => setF({ ...f, dept: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Department Postal Address</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Office Address, City, PIN" value={f.addr} onChange={(e) => setF({ ...f, addr: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Applicant Full Name (Indian Citizen)</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Full Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Applicant Postal Address</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Your Full Address" value={f.userAddr} onChange={(e) => setF({ ...f, userAddr: e.target.value })} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Mobile Number</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="10-digit Mobile Number" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></div>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={f.bpl} onChange={(e) => setF({ ...f, bpl: e.target.checked })} />BPL Category (Fee Exempt)</label>
          {!f.bpl && <div><label className="mb-1 block text-xs font-medium text-slate-600">Rs. 10 IPO / Court Fee / Receipt Number</label><input className="w-full rounded-lg border p-2.5 text-sm" placeholder="Enter IPO or Online Receipt No." value={f.ipo} onChange={(e) => setF({ ...f, ipo: e.target.value })} /></div>}
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Information Sought (Specific Questions)</label><textarea rows={4} className="w-full rounded-lg border p-2.5 text-sm" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} /></div>
        </div>
        <DocumentPreview title="RTI Application" content={draft} />
      </div>
      <LegalGuide {...GUIDES.rti} />
    </main>
  );
}
