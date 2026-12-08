import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { findUserById, type UserRow } from "@/lib/db";

export const SESSION_COOKIE = "kiln_session";

function secret() {
  return process.env.AUTH_SECRET ?? "";
}

export function signSession(userId: number, days = 14) {
  if (!secret()) throw new Error("AUTH_SECRET is not set.");
  const exp = Date.now() + 1000 * 60 * 60 * 24 * days;
  const payload = Buffer.from(JSON.stringify({ userId, exp })).toString("base64url");
  const sig = createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function readSession(token: string | undefined) {
  if (!token || !secret()) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = createHmac("sha256", secret()).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as { userId?: number; exp?: number };
    if (!data.userId || !data.exp || data.exp < Date.now()) return null;
    return data.userId;
  } catch {
    return null;
  }
}

export function sessionCookieOptions(days = 14) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * days,
  };
}

export async function currentUser(): Promise<UserRow | null> {
  const jar = await cookies();
  const userId = readSession(jar.get(SESSION_COOKIE)?.value);
  if (!userId) return null;
  return findUserById(userId);
}

export function safeNext(value: string | null | undefined) {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/packages";
  return value;
}
