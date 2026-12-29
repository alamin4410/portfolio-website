import { NextResponse } from "next/server";
import { ensureSchema, getDb, listProjects } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const projects = await listProjects();
    return NextResponse.json({ projects });
  } catch {
    return NextResponse.json({ error: "Failed to load projects" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const tagline = String(body.tagline || "").trim();
    const category = String(body.category || "Web Apps").trim();

    if (!title || !tagline) {
      return NextResponse.json(
        { error: "Title and tagline are required" },
        { status: 400 }
      );
    }

    const id =
      String(body.id || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, "-") || `project-${Date.now()}`;

    await ensureSchema();
    const db = getDb();

    await db.execute({
      sql: `INSERT INTO projects (id, title, tagline, category, year, metric, problem, solution, impact, highlights_json, stack_json, live_url, github_url, featured)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        id,
        title,
        tagline,
        category,
        String(body.year || new Date().getFullYear()),
        String(body.metric || "Production"),
        String(body.problem || ""),
        String(body.solution || ""),
        String(body.impact || ""),
        JSON.stringify(Array.isArray(body.highlights) ? body.highlights : []),
        JSON.stringify(Array.isArray(body.stack) ? body.stack : []),
        String(body.liveUrl || "https://example.com"),
        String(body.githubUrl || "https://github.com/alamin4410"),
        body.featured ? 1 : 0,
      ],
    });

    const projects = await listProjects();
    return NextResponse.json({ ok: true, id, projects }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
