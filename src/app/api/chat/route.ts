import { NextResponse } from "next/server";
import { listProjects } from "@/lib/db";
import { portfolioData } from "@/data/portfolio";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const question = String(body.message || "").trim();
    if (!question) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const projects = await listProjects();
    const contextSummary = {
      name: portfolioData.profile.name,
      role: portfolioData.profile.role,
      location: portfolioData.profile.location,
      availability: portfolioData.profile.availability,
      email: portfolioData.profile.email,
      whatsapp: portfolioData.profile.whatsappDisplay,
      socials: portfolioData.socials.map((s) => `${s.label}: ${s.url}`),
      skills: portfolioData.skills,
      projects: projects.map((p) => ({
        title: p.title,
        category: p.category,
        metric: p.metric,
        tagline: p.tagline,
        stack: p.stack,
      })),
    };

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const prompt = `You are ${portfolioData.profile.name}'s helpful AI Portfolio Assistant. Answer the visitor's question concisely (2-4 sentences, friendly and professional) using ONLY the verified portfolio context below. Never invent facts or reveal secrets.\n\nPortfolio Context:\n${JSON.stringify(contextSummary)}\n\nVisitor Question: ${question}`;

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
            }),
          }
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) {
            return NextResponse.json({ reply, mode: "gemini" });
          }
        }
      } catch {
        // Fall through to deterministic local assistant
      }
    }

    // Smart deterministic fallback when GEMINI_API_KEY is not configured
    const q = question.toLowerCase();
    let reply = `${portfolioData.profile.name} is a ${portfolioData.profile.role} based in ${portfolioData.profile.location} (${portfolioData.profile.availability}). You can explore ${projects.length} featured projects above or reach out directly at ${portfolioData.profile.email} / WhatsApp ${portfolioData.profile.whatsappDisplay}.`;

    if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("স্কিল")) {
      const topSkills = portfolioData.skills.flatMap((s) => s.items).slice(0, 10).join(", ");
      reply = `${portfolioData.profile.name}'s core stack includes ${topSkills}. He specializes in building fast Next.js + TypeScript web apps, AI workflows, and accessible UI systems.`;
    } else if (q.includes("project") || q.includes("work") || q.includes("প্রজেক্ট")) {
      const titles = projects.slice(0, 3).map((p) => `${p.title} (${p.metric})`).join("; ");
      reply = `Recent featured work includes: ${titles}. Click any project card on the page to open its full Problem → Solution → Impact case study drawer.`;
    } else if (
      q.includes("hire") ||
      q.includes("contact") ||
      q.includes("email") ||
      q.includes("whatsapp") ||
      q.includes("যোগাযোগ")
    ) {
      reply = `You can reach ${portfolioData.profile.name} directly via Email (${portfolioData.profile.email}), WhatsApp / Telegram (${portfolioData.profile.whatsappDisplay}), LinkedIn, or the Contact form at the bottom of this page.`;
    }

    return NextResponse.json({ reply, mode: "local" });
  } catch {
    return NextResponse.json({ error: "Chat request failed" }, { status: 500 });
  }
}
