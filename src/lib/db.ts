import { createClient, type Client } from "@libsql/client";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

interface D1Prepared {
  bind: (...args: unknown[]) => {
    all: <T = Record<string, unknown>>() => Promise<{ results: T[] }>;
    first: <T = Record<string, unknown>>() => Promise<T | null>;
    run: () => Promise<unknown>;
  };
  all: <T = Record<string, unknown>>() => Promise<{ results: T[] }>;
  first: <T = Record<string, unknown>>() => Promise<T | null>;
  run: () => Promise<unknown>;
}

interface D1Like {
  prepare: (sql: string) => D1Prepared;
  exec: (sql: string) => Promise<unknown>;
}

export interface InquiryRecord {
  id: string;
  project_type: string;
  name: string;
  email: string;
  message: string;
  status: string;
  created_at: string;
}

let libsqlClient: Client | null = null;
let seeded = false;

async function getD1(): Promise<D1Like | null> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx.env as Record<string, unknown> | undefined;
    if (env && env.DB) {
      return env.DB as D1Like;
    }
  } catch {
    // Not running inside Cloudflare Workers
  }
  return null;
}

function getLibsql(): Client {
  if (!libsqlClient) {
    const url = process.env.DATABASE_URL || "file:portfolio.db";
    libsqlClient = createClient({ url });
  }
  return libsqlClient;
}

async function queryAll<T = Record<string, unknown>>(
  sql: string,
  args: unknown[] = []
): Promise<T[]> {
  const d1 = await getD1();
  if (d1) {
    const stmt = d1.prepare(sql);
    const res = args.length > 0 ? await stmt.bind(...args).all<T>() : await stmt.all<T>();
    return res.results || [];
  }
  const db = getLibsql();
  const res = await db.execute({ sql, args: args as (string | number | null)[] });
  return res.rows as unknown as T[];
}

async function executeSql(sql: string, args: unknown[] = []): Promise<void> {
  const d1 = await getD1();
  if (d1) {
    const stmt = d1.prepare(sql);
    if (args.length > 0) {
      await stmt.bind(...args).run();
    } else {
      await stmt.run();
    }
    return;
  }
  const db = getLibsql();
  await db.execute({ sql, args: args as (string | number | null)[] });
}

export async function ensureSchema(): Promise<void> {
  if (seeded) return;

  await executeSql(`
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

  await executeSql(`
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

  const rows = await queryAll<{ cnt: number }>("SELECT COUNT(*) as cnt FROM projects");
  const count = Number(rows[0]?.cnt ?? 0);

  if (count === 0) {
    for (const p of portfolioData.projects) {
      await executeSql(
        `INSERT INTO projects (id, title, tagline, category, year, metric, problem, solution, impact, highlights_json, stack_json, live_url, github_url, featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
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
        ]
      );
    }
  }

  seeded = true;
}

export async function listProjects(): Promise<ProjectItem[]> {
  try {
    await ensureSchema();
    const rows = await queryAll<Record<string, unknown>>(
      "SELECT * FROM projects ORDER BY year DESC, created_at DESC"
    );
    return rows.map((row) => ({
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
  } catch {
    return portfolioData.projects;
  }
}

export async function createProject(p: ProjectItem): Promise<ProjectItem[]> {
  await ensureSchema();
  await executeSql(
    `INSERT INTO projects (id, title, tagline, category, year, metric, problem, solution, impact, highlights_json, stack_json, live_url, github_url, featured)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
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
    ]
  );
  return listProjects();
}

export async function deleteProject(id: string): Promise<ProjectItem[]> {
  await ensureSchema();
  await executeSql("DELETE FROM projects WHERE id = ?", [id]);
  return listProjects();
}

export async function listInquiries(): Promise<InquiryRecord[]> {
  await ensureSchema();
  return queryAll<InquiryRecord>(
    "SELECT id, project_type, name, email, message, status, created_at FROM inquiries ORDER BY created_at DESC"
  );
}

export async function createInquiry(item: {
  id: string;
  projectType: string;
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  await ensureSchema();
  await executeSql(
    `INSERT INTO inquiries (id, project_type, name, email, message, status)
     VALUES (?, ?, ?, ?, ?, 'new')`,
    [item.id, item.projectType, item.name, item.email, item.message]
  );
}

function safeParseArray(val: unknown): string[] {
  try {
    const parsed = JSON.parse(String(val));
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}
