"use client";
import { useState } from "react";
import { Copy, Check, Printer } from "lucide-react";
export function DocumentPreview({ title, content }: {title:string;content:string}) {
  const [copied, setCopied] = useState(false);
  const copyText = () => { navigator.clipboard.writeText(content); setCopied(true); setTimeout(()=>setCopied(false),2000); };
  const printDoc = () => { const w = window.open("","_blank"); if(!w)return; w.document.write(`<html><head><title>${title}</title><style>body{font-family:Georgia,serif;line-height:1.6;padding:40px;max-width:800px;margin:auto}pre{white-space:pre-wrap;font-family:inherit;font-size:14px}</style></head><body><pre>${content}</pre></body></html>`); w.document.close(); w.print(); };
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">Live Draft Preview</span>
        <div className="flex gap-2">
          <button onClick={copyText} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium">{copied?"Copied":"Copy"}</button>
          <button onClick={printDoc} className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white">Print / PDF</button>
        </div>
      </div>
      <pre className="min-h-[440px] whitespace-pre-wrap p-6 font-serif text-sm leading-relaxed text-slate-900">{content}</pre>
    </div>
  );
}
