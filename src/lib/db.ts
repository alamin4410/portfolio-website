import { createClient, type Client } from "@libsql/client";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

let client: Client | null = null;
let initialized = false;

export function getDb(): Client {
  if (!client) {
    const url = process.env.DATABASE_URL || "file:portfolio.db";
    client = createClient({ url });
  }
  return client;
}

export async function ensureSchema(): Promise<void> {
  if (initialized) return;
  const db = getDb();

  await db.execute(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      tagline TEXT NOT NULL,
      category TEXT NOT NULL,
      year TEXT NOT NULL,
      metric TEXT NOT NULL,
      problem TEXT NOT NULL,
      solution TEXT NOT NULL,
      impact TEXT NOT NULL,
      highlights_json TEXT NOT NULL,
      stack_json TEXT NOT NULL,
      live_url TEXT NOT NULL,
      github_url TEXT NOT NULL,
      featured INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS inquiries (
      id TEXT PRIMARY KEY,
      project_type TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const countResult = await db.execute("SELECT COUNT(*) as cnt FROM projects");
  const count = Number(countResult.rows[0]?.cnt ?? 0);

  if (count === 0) {
    for (const p of portfolioData.projects) {
      await db.execute({
        sql: `INSERT INTO projects (id, title, tagline, category, year, metric, problem, solution, impact, highlights_json, stack_json, live_url, github_url, featured)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          p.id,
          p.title,
          p.tagline,
          p.category,
          p.year,
          p.metric,
          p.problem,
          p.solution,
          p.impact,
          JSON.stringify(p.highlights),
          JSON.stringify(p.stack),
          p.liveUrl,
          p.githubUrl,
          p.featured ? 1 : 0,
        ],
      });
    }
  }

  initialized = true;
}

export async function listProjects(): Promise<ProjectItem[]> {
  await ensureSchema();
  const db = getDb();
  const res = await db.execute("SELECT * FROM projects ORDER BY year DESC, created_at DESC");

  return res.rows.map((row) => ({
    id: String(row.id),
    title: String(row.title),
    tagline: String(row.tagline),
    category: String(row.category) as ProjectItem["category"],
    year: String(row.year),
    metric: String(row.metric),
    problem: String(row.problem),
    solution: String(row.solution),
    impact: String(row.impact),
    highlights: safeParseArray(row.highlights_json),
    stack: safeParseArray(row.stack_json),
    liveUrl: String(row.live_url),
    githubUrl: String(row.github_url),
    featured: Number(row.featured) === 1,
  }));
}

function safeParseArray(val: unknown): string[] {
  try {
    const parsed = JSON.parse(String(val));
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}
