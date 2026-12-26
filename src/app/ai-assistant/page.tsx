"use client";
import { useState } from "react";
import { useLang } from "@/components/legal/LegalShell";
export default function AssistantPage() {
  const { lang } = useLang();
  const [q, setQ] = useState("");
  const [dt, setDt] = useState("2025-02-01");
  const [ans, setAns] = useState("");
  const ask = () => {
    const regime = dt >= "2024-07-01" ? "BNS / BNSS / BSA, 2023 (Post-1 July 2024)" : "IPC / CrPC / IEA (Pre-1 July 2024)";
    setAns(`[Language: ${lang.toUpperCase()} | Applicable Regime: ${regime}]\n\nQuery: ${q || "General Legal Query"}\n\n1. Statutory Framework: Because the incident date is ${dt}, ${regime} governs criminal procedure and substantive offences.\n2. Immediate Actionable Steps:\n   - For cyber financial fraud: Call 1930 immediately and log a complaint at cybercrime.gov.in.\n   - For cheque bounce (NI Act Sec 138): Send a statutory demand notice within 30 days of the Bank Return Memo.\n   - For free legal representation: Contact your District Legal Services Authority (DLSA) or dial NALSA Helpline 15100.\n\nNote: Educational legal awareness guidance under BCI Rule 36—consult an enrolled Advocate for formal case representation.`);
  };
  return (
    <main className="mx-auto max-w-4xl px-4 pt-10 space-y-6">
      <h1 className="text-2xl font-bold">Multilingual Legal Awareness Assistant</h1>
      <div className="rounded-xl border bg-white p-6 space-y-4">
        <div><label className="mb-1 block text-xs font-medium text-slate-600">Incident / Cause of Action Date (Determines BNS vs IPC)</label><input type="date" className="rounded-lg border p-2.5 text-sm" value={dt} onChange={(e) => setDt(e.target.value)} /></div>
        <div><label className="mb-1 block text-xs font-medium text-slate-600">Describe Your Legal Question</label><textarea rows={4} className="w-full rounded-lg border p-2.5 text-sm" placeholder="e.g. Someone stopped payment on a cheque issued to me, or police refused to register FIR..." value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <button onClick={ask} className="rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800">Analyze Legal Position</button>
        {ans && <pre className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-sans text-sm leading-relaxed text-slate-800">{ans}</pre>}
      </div>
    </main>
  );
}
