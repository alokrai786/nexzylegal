"use client";
import { useState } from "react";
export default function AnalyserPage() {
  const [txt, setTxt] = useState("");
  const [findings, setFindings] = useState<string[]>([]);
  const scan = () => {
    const t = txt.toLowerCase(); const out: string[] = [];
    if (t.includes("138") || t.includes("cheque")) out.push("Cheque Dishonour Clause Detected: Verify 30-day notice window from Bank Return Memo and 15-day cure period.");
    if (t.includes("arbitration")) out.push("Arbitration Clause Detected: Check seat/venue of arbitration and unilateral arbitrator appointment risks.");
    if (t.includes("lock-in") || t.includes("deposit") || t.includes("rent")) out.push("Tenancy Clause Detected: Confirm notice period symmetry (1-2 months), security deposit refund timeline, and 11-month vs 12+ month registration rule.");
    if (!t.includes("jurisdiction")) out.push("Missing Exclusive Jurisdiction Clause: Consider specifying local civil court jurisdiction (e.g., Ghaziabad / Delhi).");
    if (out.length === 0) out.push("General Review: Verify party names, dates, consideration amount, witness signatures, and appropriate state e-Stamp denomination.");
    setFindings(out);
  };
  return (
    <main className="mx-auto max-w-4xl px-4 pt-10 space-y-6">
      <h1 className="text-2xl font-bold">Legal Notice &amp; Agreement Risk Analyser</h1>
      <div className="rounded-xl border bg-white p-6 space-y-4">
        <div><label className="mb-1 block text-xs font-medium text-slate-600">Paste Legal Notice, Agreement, or Contract Text (Processed Locally in Browser)</label><textarea rows={6} className="w-full rounded-lg border p-2.5 text-sm" placeholder="Paste text from a legal notice, rent agreement, or demand letter..." value={txt} onChange={(e) => setTxt(e.target.value)} /></div>
        <button onClick={scan} className="rounded-lg bg-blue-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-800">Run Risk &amp; Statutory Scan</button>
        {findings.length > 0 && <ul className="list-disc space-y-2 rounded-lg border border-amber-200 bg-amber-50 p-4 pl-8 text-sm text-amber-950">{findings.map((f, i) => <li key={i}>{f}</li>)}</ul>}
      </div>
    </main>
  );
}
