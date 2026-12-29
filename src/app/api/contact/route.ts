import crypto from "crypto";
import { NextResponse } from "next/server";
import { ensureSchema, getDb } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureSchema();
    const db = getDb();
    const res = await db.execute(
      "SELECT id, project_type, name, email, message, status, created_at FROM inquiries ORDER BY created_at DESC"
    );
    return NextResponse.json({ inquiries: res.rows });
  } catch {
    return NextResponse.json({ error: "Failed to load inquiries" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const projectType = String(body.projectType || "General").trim();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !message || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid name, email, and message are required." },
        { status: 400 }
      );
    }

    await ensureSchema();
    const db = getDb();
    const id = crypto.randomUUID();

    await db.execute({
      sql: `INSERT INTO inquiries (id, project_type, name, email, message, status)
            VALUES (?, ?, ?, ?, ?, 'new')`,
      args: [id, projectType, name, email, message],
    });

    // Optional instant Telegram notification if configured in .env
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (botToken && chatId) {
      const text = `New Portfolio Inquiry!\nType: ${projectType}\nFrom: ${name} (${email})\n\n${message}`;
      fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text }),
      }).catch(() => {});
    }

    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to save inquiry" }, { status: 500 });
  }
}
