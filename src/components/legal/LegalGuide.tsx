export function LegalGuide({ title, points, faqs }: { title: string; points: string[]; faqs: { q: string; a: string }[] }) {
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section className="mt-12 space-y-6 rounded-xl border border-slate-200 bg-white p-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">{points.map((p, i) => <li key={i}>{p}</li>)}</ul>
      <div className="space-y-4 border-t border-slate-100 pt-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">Frequently Asked Questions</h3>
        {faqs.map((f, i) => (
          <div key={i} className="space-y-1"><p className="text-sm font-semibold text-slate-900">{f.q}</p><p className="text-sm text-slate-600">{f.a}</p></div>
        ))}
      </div>
    </section>
  );
}
