"use client";
import { useState } from "react";
const DATA: Record<string, { slsa: string; slsaUrl: string; cyber: string; consumer: string; stamp: string }> = {
  "Uttar Pradesh": { slsa: "UP State Legal Services Authority (UPSLSA), Lucknow / District DLSA", slsaUrl: "https://nalsa.gov.in", cyber: "Dial 1930 • UP Cyber Crime HQ Lucknow & District Cyber Police Station (cybercrime.gov.in)", consumer: "UP State Consumer Disputes Redressal Commission & District Commissions via edaakhil.nic.in", stamp: "IGRS UP Portal (igrsup.gov.in) & SHCIL e-Stamp Centres" },
  "Delhi (NCT)": { slsa: "Delhi State Legal Services Authority (DSLSA), Patiala House Courts", slsaUrl: "https://dslsa.org", cyber: "Dial 1930 • IFSO Special Cell, Dwarka & District Cyber Police Stations", consumer: "Delhi State & District Consumer Commissions via edaakhil.nic.in", stamp: "DORIS Delhi (doris.delhigovt.nic.in) & SHCIL e-Stamping" },
  "Maharashtra": { slsa: "Maharashtra State Legal Services Authority (MSLSA), Mumbai", slsaUrl: "https://nalsa.gov.in", cyber: "Dial 1930 • Maharashtra Cyber Cell & District Cyber Police Stations", consumer: "Maharashtra State & District Consumer Commissions via edaakhil.nic.in", stamp: "IGR Maharashtra (igrmaharashtra.gov.in) & GRAS e-Challan" },
  "Telangana": { slsa: "Telangana State Legal Services Authority (TSLSA), Hyderabad", slsaUrl: "https://nalsa.gov.in", cyber: "Dial 1930 • Telangana Cyber Security Bureau (TGCSB)", consumer: "Telangana State & District Consumer Commissions via edaakhil.nic.in", stamp: "Registration & Stamps Dept Telangana (registration.telangana.gov.in)" },
  "West Bengal": { slsa: "West Bengal State Legal Services Authority (WBSLSA), Kolkata", slsaUrl: "https://nalsa.gov.in", cyber: "Dial 1930 • West Bengal Cyber Crime Wing & Kolkata Police Cyber Cell", consumer: "West Bengal State & District Consumer Commissions via edaakhil.nic.in", stamp: "Directorate of Registration & Stamp Revenue WB (wbregistration.gov.in)" },
};
export default function AuthorityPage() {
  const [st, setSt] = useState("Uttar Pradesh");
  const d = DATA[st];
  return (
    <main className="mx-auto max-w-4xl px-4 pt-10 space-y-6">
      <h1 className="text-2xl font-bold">Indian Legal Authority &amp; Forum Finder</h1>
      <div className="rounded-xl border bg-white p-6 space-y-4">
        <div><label className="mb-1 block text-xs font-medium text-slate-600">Select State / Union Territory</label><select className="w-full rounded-lg border p-2.5 text-sm" value={st} onChange={(e) => setSt(e.target.value)}>{Object.keys(DATA).map((s) => <option key={s}>{s}</option>)}</select></div>
        <div className="grid gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-lg border p-4"><p className="font-bold text-slate-900">Free Legal Aid (SLSA / DLSA)</p><p className="mt-1 text-slate-600">{d.slsa}</p><a href={d.slsaUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-semibold text-blue-900 underline">Official Portal →</a></div>
          <div className="rounded-lg border p-4"><p className="font-bold text-slate-900">Cyber Crime Reporting</p><p className="mt-1 text-slate-600">{d.cyber}</p></div>
          <div className="rounded-lg border p-4"><p className="font-bold text-slate-900">Consumer Commission Filing</p><p className="mt-1 text-slate-600">{d.consumer}</p></div>
          <div className="rounded-lg border p-4"><p className="font-bold text-slate-900">Stamp Duty &amp; Sub-Registrar</p><p className="mt-1 text-slate-600">{d.stamp}</p></div>
        </div>
      </div>
    </main>
  );
}
