import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "portfolio_admin_session";
const ADMIN_EMAIL = "hamasha027@gmail.com";
const ADMIN_PASSWORD = "hama123456@";

function getSecret() {
  return (
    process.env.AUTH_SECRET ||
    "mohammed-kh-portfolio-admin-secret-2026-x9k2m7"
  );
}

export function verifyCredentials(email: string, password: string): boolean {
  return (
    email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
    password === ADMIN_PASSWORD
  );
}

export function createSessionToken(email: string): string {
  const payload = `${email.toLowerCase()}|${Date.now()}`;
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
  return Buffer.from(`${payload}|${sig}`).toString("base64url");
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const parts = decoded.split("|");
    if (parts.length !== 3) return false;
    const [email, timestamp, sig] = parts;
    if (email !== ADMIN_EMAIL.toLowerCase()) return false;
    const expected = crypto
      .createHmac("sha256", getSecret())
      .update(`${email}|${timestamp}`)
      .digest("hex");
    if (sig.length !== expected.length) return false;
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
