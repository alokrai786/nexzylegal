"use client";
import { useState } from "react";
const MAP = [
  { topic: "Cheating & Online Fraud", ipc: "IPC Section 420", bns: "BNS Section 318(4)" },
  { topic: "Criminal Breach of Trust", ipc: "IPC Section 406", bns: "BNS Section 316(2)" },
  { topic: "Criminal Intimidation", ipc: "IPC Section 506", bns: "BNS Section 351(2)" },
  { topic: "Defamation", ipc: "IPC Section 499 / 500", bns: "BNS Section 356" },
  { topic: "FIR Registration (Cognizable)", ipc: "CrPC Section 154", bns: "BNSS Section 173 (Zero FIR & e-FIR)" },
  { topic: "Electronic Evidence Certificate", ipc: "IEA Section 65B", bns: "BSA Section 63" },
];
export default function LawTransitionPage() {
  const [dt, setDt] = useState("2025-01-15");
  const isNew = dt >= "2024-07-01";
  return (
    <main className="mx-auto max-w-4xl px-4 pt-10 space-y-6">
      <h1 className="text-2xl font-bold">BNS / BNSS / BSA vs. IPC / CrPC / IEA Law Mapper</h1>
      <div className="rounded-xl border bg-white p-6 space-y-4">
        <div><label className="mb-1 block text-xs font-medium text-slate-600">Select Date of Offence / Incident</label><input type="date" className="rounded-lg border p-2.5 text-sm" value={dt} onChange={(e) => setDt(e.target.value)} /></div>
        <div className={`rounded-lg p-4 text-sm font-medium ${isNew ? "bg-emerald-50 text-emerald-950 border border-emerald-200" : "bg-amber-50 text-amber-950 border border-amber-200"}`}>
          {isNew ? "Incident occurred ON or AFTER 1 July 2024: Bharatiya Nyaya Sanhita (BNS), BNSS, and BSA, 2023 govern substantive offences, FIRs, and evidence." : "Incident occurred BEFORE 1 July 2024: Indian Penal Code (IPC), CrPC, and Indian Evidence Act (IEA) govern substantive offences and pending trials."}
        </div>
      </div>
      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-600"><tr><th className="p-3">Offence / Procedure</th><th className="p-3">Pre-1 July 2024</th><th className="p-3">Post-1 July 2024</th></tr></thead><tbody className="divide-y">{MAP.map((r, i) => <tr key={i}><td className="p-3 font-medium">{r.topic}</td><td className="p-3 text-slate-600">{r.ipc}</td><td className="p-3 font-semibold text-blue-900">{r.bns}</td></tr>)}</tbody></table>
      </div>
    </main>
  );
}
