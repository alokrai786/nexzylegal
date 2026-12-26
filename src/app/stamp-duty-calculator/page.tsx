"use client";
import { useState } from "react";
import { PartnerActions } from "@/components/legal/PartnerActions";
import { LegalGuide } from "@/components/legal/LegalGuide";
import { GUIDES } from "@/lib/legalGuides";
const RATES: Record<string, { m: number; f: number; j: number; reg: number; cap?: number; note: string }> = {
  "Uttar Pradesh (UP)": { m: 7, f: 6, j: 6.5, reg: 1, note: "UP grants 1% stamp duty rebate for women buyers (up to Rs. 10 lakh value rebate cap)." },
  "Delhi (NCT)": { m: 6, f: 4, j: 5, reg: 1, note: "Includes MCD/NDMC transfer duty." },
  "Maharashtra": { m: 6, f: 5, j: 5.5, reg: 1, cap: 30000, note: "Registration fee capped at Rs. 30,000 above Rs. 30L." },
  "Karnataka": { m: 5.6, f: 5.6, j: 5.6, reg: 1, note: "Includes cess & surcharge on base 5% stamp duty." },
};
export default function StampPage() {
  const [state, setState] = useState("Uttar Pradesh (UP)");
  const [val, setVal] = useState(5000000);
  const [buyer, setBuyer] = useState<"m" | "f" | "j">("f");
  const c = RATES[state]; const rate = c[buyer]; const duty = Math.round((val * rate) / 100); const rawReg = Math.round((val * c.reg) / 100); const reg = c.cap ? Math.min(rawReg, c.cap) : rawReg;
  return (
    <main className="mx-auto max-w-4xl px-4 pt-10">
      <h1 className="text-2xl font-bold">UP & India Stamp Duty Calculator</h1>
      <div className="mt-6 grid gap-6 rounded-xl border bg-white p-6 md:grid-cols-2">
        <div className="space-y-4">
          <div><label className="mb-1 block text-xs font-medium text-slate-600">State / Union Territory</label><select className="w-full rounded-lg border p-2.5 text-sm" value={state} onChange={(e) => setState(e.target.value)}>{Object.keys(RATES).map((s) => <option key={s}>{s}</option>)}</select></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Property Consideration / Circle Value (₹)</label><input type="number" className="w-full rounded-lg border p-2.5 text-sm" value={val} onChange={(e) => setVal(Number(e.target.value) || 0)} /></div>
          <div><label className="mb-1 block text-xs font-medium text-slate-600">Buyer Ownership Category</label><select className="w-full rounded-lg border p-2.5 text-sm" value={buyer} onChange={(e) => setBuyer(e.target.value as "f")}><option value="f">Female Owner</option><option value="m">Male Owner</option><option value="j">Joint (Male + Female)</option></select></div>
        </div>
        <div className="rounded-xl bg-slate-900 p-6 text-white">
          <div className="flex justify-between text-sm"><span>Stamp Duty ({rate}%)</span><span>Rs. {duty.toLocaleString("en-IN")}</span></div>
          <div className="mt-2 flex justify-between text-sm"><span>Registration ({c.reg}%)</span><span>Rs. {reg.toLocaleString("en-IN")}</span></div>
          <div className="mt-4 border-t border-slate-700 pt-3 flex justify-between text-lg font-bold"><span>Total Charges</span><span className="text-emerald-400">Rs. {(duty + reg).toLocaleString("en-IN")}</span></div>
          <p className="mt-4 text-xs text-slate-300">{c.note}</p>
        </div>
      </div>
      <PartnerActions category="property" />
      <LegalGuide {...GUIDES.stamp} />
    </main>
  );
}
