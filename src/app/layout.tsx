import type { Metadata } from "next";
import "./globals.css";
import { Navbar, LegalDisclaimer } from "@/components/legal/LegalShell";
export const metadata: Metadata = {
  title: "nexzylegal — Zero-Server Indian Legal Document Generators",
  description: "Free browser-only RTI, Consumer Complaint, Section 138 Cheque Bounce Notice, UP Stamp Duty Calculator, and Rent Agreement Builder.",
};
export default function RootLayout({ children }: {children:React.ReactNode}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <Navbar />{children}<LegalDisclaimer />
      </body>
    </html>
  );
}
