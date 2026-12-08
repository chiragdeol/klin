import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { databaseConfigured, findUserByEmail } from "@/lib/db";
import { SESSION_COOKIE, sessionCookieOptions, signSession } from "@/lib/session";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: string; password?: string; remember?: boolean } | null;
  const email = body?.email?.trim().toLowerCase() ?? "";
  const password = body?.password ?? "";
  if (!databaseConfigured()) {
    return NextResponse.json({ error: "Accounts stay on the MySQL host. This copy only shows the catalog." }, { status: 503 });
  }
  const row = await findUserByEmail(email);
  const hash = row ? String(row.password_hash) : "";
  const matches = hash ? await bcrypt.compare(password, hash) : false;
  if (!row || !matches) {
    return NextResponse.json({ error: "Email or password does not match." }, { status: 401 });
  }
  const days = body?.remember ? 30 : 1;
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, signSession(Number(row.id), days), sessionCookieOptions(days));
  return response;
}
