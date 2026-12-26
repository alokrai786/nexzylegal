"use client";
import { useState } from "react";
import { Copy, Check, Printer, FileDown } from "lucide-react";
import { PartnerActions } from "./PartnerActions";
export function DocumentPreview({ title, content, partnerCategory = "general" }: { title: string; content: string; partnerCategory?: "property" | "estamp" | "business" | "general" }) {
  const [copied, setCopied] = useState(false);
  const copyText = () => { navigator.clipboard.writeText(content); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const downloadDoc = () => { const blob = new Blob(["\ufeff", content], { type: "application/msword" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${title.toLowerCase().replace(/\s+/g, "-")}.doc`; a.click(); };
  const printDoc = () => { const w = window.open("", "_blank"); if (!w) return; w.document.write(`<html><head><title>${title}</title><style>body{font-family:Georgia,serif;line-height:1.6;padding:40px;max-width:800px;margin:auto}pre{white-space:pre-wrap;font-family:inherit;font-size:14px}</style></head><body><pre>${content}</pre></body></html>`); w.document.close(); w.print(); };
  return (
    <div>
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-slate-50 px-4 py-3">
          <span className="text-xs font-semibold uppercase text-slate-600">Live Draft Preview</span>
          <div className="flex gap-2">
            <button onClick={copyText} className="inline-flex items-center gap-1 rounded-lg border bg-white px-2.5 py-1.5 text-xs font-medium">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}{copied ? "Copied" : "Copy"}</button>
            <button onClick={downloadDoc} className="inline-flex items-center gap-1 rounded-lg border bg-white px-2.5 py-1.5 text-xs font-medium"><FileDown className="h-3.5 w-3.5" />Word (.doc)</button>
            <button onClick={printDoc} className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white"><Printer className="h-3.5 w-3.5" />Print / PDF</button>
          </div>
        </div>
        <pre className="min-h-[420px] whitespace-pre-wrap p-6 font-serif text-sm leading-relaxed text-slate-900">{content}</pre>
      </div>
      <PartnerActions category={partnerCategory} />
    </div>
  );
}
