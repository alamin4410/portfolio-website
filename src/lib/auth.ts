import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "portfolio_admin_session";

function getSecret(): string {
  return process.env.AUTH_SECRET || "local-dev-secret-key-change-in-prod-959ae41b";
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "alamin-admin-2026";
}

export function signAdminToken(timestamp: number): string {
  const payload = `admin:${timestamp}`;
  const sig = crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
  return `${payload}:${sig}`;
}

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(":");
  if (parts.length !== 3 || parts[0] !== "admin") return false;

  const timestamp = Number(parts[1]);
  if (!Number.isFinite(timestamp)) return false;
  // Expire after 7 days
  if (Date.now() - timestamp > 7 * 24 * 60 * 60 * 1000) return false;

  const expected = signAdminToken(timestamp);
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}
