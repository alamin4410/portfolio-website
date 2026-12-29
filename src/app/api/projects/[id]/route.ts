import { NextResponse } from "next/server";
import { ensureSchema, getDb, listProjects } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    await ensureSchema();
    const db = getDb();
    await db.execute({ sql: "DELETE FROM projects WHERE id = ?", args: [id] });
    const projects = await listProjects();
    return NextResponse.json({ ok: true, projects });
  } catch {
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
