import { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://nexzylegal.com";
  const routes = ["", "/rti-generator/", "/consumer-complaint/", "/cheque-bounce-notice/", "/stamp-duty-calculator/", "/rent-agreement/", "/money-recovery-notice/", "/affidavit-generator/", "/eviction-vacate-notice/", "/law-transition/", "/authority-finder/", "/ai-assistant/", "/document-analyser/", "/privacy/", "/disclaimer/"];
  return routes.map((r) => ({ url: `${base}${r}`, lastModified: new Date(), changeFrequency: "monthly", priority: r === "" ? 1 : 0.8 }));
}
