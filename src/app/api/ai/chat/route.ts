import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import crypto from "node:crypto";
import { GUIDES } from "@/lib/legalGuides";

type Lang = "en" | "hi" | "te" | "bn";
type LawRegime = "BNS_2023" | "IPC_1860" | "CIVIL_STATUTE";

const getAdmin = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const hashQ = (t: string) => crypto.createHash("sha256").update(t.trim().toLowerCase().replace(/\s+/g, " ")).digest("hex");
const getRegime = (dt?: string, r?: string): LawRegime => r === "CIVIL_STATUTE" ? "CIVIL_STATUTE" : (!dt || dt >= "2024-07-01" ? "BNS_2023" : "IPC_1860");

function getGrounding(prompt: string): string {
  const q = prompt.toLowerCase();
  const keys = ["rti", "consumer", "sec138", "stamp", "rent", "recovery", "affidavit", "vacate"].filter((k) => q.includes(k === "sec138" ? "138" : k));
  return keys.map((k) => GUIDES[k] ? `${GUIDES[k].title}: ${GUIDES[k].points.join(" ")}` : "").join("\n");
}

async function getEmbed1536(text: string): Promise<number[] | null> {
  if (process.env.GEMINI_API_KEY) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "models/gemini-embedding-001", content: { parts: [{ text }] }, outputDimensionality: 1536 }),
    });
    return r.ok ? (await r.json())?.embedding?.values || null : null;
  }
  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const prompt = String(body.prompt || body.question || "").trim();
    const lang: Lang = ["en", "hi", "te", "bn"].includes(body.lang) ? body.lang : "en";
    const regime = getRegime(body.incidentDate, body.lawRegime);
    if (!prompt) return NextResponse.json({ error: "Question is required." }, { status: 400 });

    const sb = getAdmin();
    const qHash = hashQ(prompt);
    const { data: exact } = await sb.from("knowledge_cache").select("id, answer_text, hit_count").eq("lang", lang).eq("law_regime", regime).eq("question_hash", qHash).maybeSingle();
    if (exact) {
      await sb.from("knowledge_cache").update({ hit_count: (exact.hit_count || 1) + 1 }).eq("id", exact.id);
      return NextResponse.json({ answer: exact.answer_text, lawRegime: regime, cacheLayer: "L1_EXACT_HASH" });
    }

    const emb = await getEmbed1536(prompt);
    if (emb) {
      const { data: sem } = await sb.rpc("match_knowledge_cache", { query_embedding: emb, p_lang: lang, p_law_regime: regime, match_threshold: 0.92, match_count: 1 });
      if (sem?.length) return NextResponse.json({ answer: sem[0].answer_text, lawRegime: regime, cacheLayer: "L2_PGVECTOR" });
    }

    const sys = `You are an Indian Legal Awareness Assistant for nexzylegal.com. Reply in ${lang}. Regime: ${regime}. Cite Indian statutes & portals (1930, NALSA 15100, e-Daakhil). BCI Rule 36: Do NOT solicit legal work; advise consulting an Advocate.\n${getGrounding(prompt)}`;
    const aiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: [{ role: "user", parts: [{ text: prompt }] }] }),
    });
    const aiJson = await aiRes.json();
    if (!aiRes.ok) throw new Error(aiJson?.error?.message || "AI provider error");
    const answer = aiJson?.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";

    await sb.from("knowledge_cache").upsert({ lang, law_regime: regime, question_hash: qHash, question_text: prompt, answer_text: answer, embedding: emb }, { onConflict: "lang,law_regime,question_hash" });
    return NextResponse.json({ answer, lawRegime: regime, cacheLayer: "L4_LLM" });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Server error" }, { status: 500 });
  }
}
