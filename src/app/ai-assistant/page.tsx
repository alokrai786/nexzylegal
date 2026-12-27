"use client";
import { useState } from "react";
import { useLang } from "@/components/legal/LegalShell";

export default function AssistantPage() {
  const { lang } = useLang();
  const [q, setQ] = useState("");
  const [dt, setDt] = useState("2025-02-01");
  const [ans, setAns] = useState("");
  const [meta, setMeta] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const ask = async () => {
    if (!q.trim()) return;
    setLoading(true); setAns(""); setMeta("");
    const res = await fetch("/api/ai/chat/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: q, lang, incidentDate: dt }) });
    const data = await res.json();
    setAns(data.answer || data.error || "Error");
    if (data.lawRegime) setMeta(`${data.lawRegime} • ${data.cacheLayer}`);
    setLoading(false);
  };
  return (
    <main className="mx-auto max-w-4xl px-4 pt-10 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Multilingual Legal Awareness Assistant</h1>
        {meta && <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{meta}</span>}
      </div>
      <div className="rounded-xl border bg-white p-6 space-y-4">
        <div><label className="mb-1 block text-xs font-medium text-slate-600">Incident Date (Determines BNS vs IPC)</label><input type="date" className="rounded-lg border p-2.5 text-sm" value={dt} onChange={(e) => setDt(e.target.value)} /></div>
        <div><label className="mb-1 block text-xs font-medium text-slate-600">Describe Your Legal Question</label><textarea rows={4} className="w-full rounded-lg border p-2.5 text-sm" placeholder="e.g. Cheque bounced or police refused FIR..." value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <button onClick={ask} disabled={loading} className="rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50">{loading ? "Analyzing Indian Statutes..." : "Analyze Legal Position"}</button>
        {ans && <pre className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-sans text-sm leading-relaxed text-slate-800">{ans}</pre>}
      </div>
    </main>
  );
}
