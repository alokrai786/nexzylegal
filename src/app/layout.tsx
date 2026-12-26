import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/legal/LegalShell";
export const metadata: Metadata = { title: "nexzylegal — Indian Legal Awareness, BNS/IPC Mapper & Document Generators", description: "Multilingual Indian legal document generators (English, Hindi, Telugu, Bengali), BNS/BNSS/BSA vs IPC/CrPC checker, Authority Finder, and UP Stamp Duty Calculator." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="min-h-screen bg-slate-50/60 text-slate-900 antialiased"><AppShell>{children}</AppShell></body></html>);
}
