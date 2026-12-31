import { NextResponse } from "next/server";
import { createProject, listProjects } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";
import type { ProjectItem } from "@/data/portfolio";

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
    const category = String(body.category || "Web Apps").trim() as ProjectItem["category"];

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

    const projects = await createProject({
      id,
      title,
      tagline,
      category,
      year: String(body.year || new Date().getFullYear()),
      metric: String(body.metric || "Production"),
      problem: String(body.problem || ""),
      solution: String(body.solution || ""),
      impact: String(body.impact || ""),
      highlights: Array.isArray(body.highlights) ? body.highlights.map(String) : [],
      stack: Array.isArray(body.stack) ? body.stack.map(String) : [],
      liveUrl: String(body.liveUrl || "https://example.com"),
      githubUrl: String(body.githubUrl || "https://github.com/alamin4410"),
      featured: Boolean(body.featured),
    });

    return NextResponse.json({ ok: true, id, projects }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
