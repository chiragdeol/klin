import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createUser, databaseConfigured, findUserByEmail } from "@/lib/db";
import { SESSION_COOKIE, sessionCookieOptions, signSession } from "@/lib/session";

function passwordOk(password: string) {
  return password.length >= 8 && /[a-z]/.test(password) && /[A-Z]/.test(password) && /\d/.test(password) && /[^A-Za-z0-9]/.test(password);
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    email?: string;
    password?: string;
    confirm?: string;
    country?: string;
    terms?: boolean;
    newsletter?: boolean;
  } | null;
  const email = body?.email?.trim().toLowerCase() ?? "";
  const password = body?.password ?? "";
  const confirm = body?.confirm ?? "";
  const country = body?.country?.trim() || "India";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  }
  if (!passwordOk(password)) {
    return NextResponse.json({ error: "Password does not meet the rules on this form." }, { status: 400 });
  }
  if (password !== confirm) return NextResponse.json({ error: "Passwords do not match." }, { status: 400 });
  if (!body?.terms) return NextResponse.json({ error: "Confirm the country and the account terms." }, { status: 400 });
  if (!databaseConfigured()) {
    return NextResponse.json({ error: "Accounts stay on the MySQL host. This copy only shows the catalog." }, { status: 503 });
  }
  const existing = await findUserByEmail(email);
  if (existing) return NextResponse.json({ error: "That email is already registered. Log in instead." }, { status: 409 });
  const passwordHash = await bcrypt.hash(password, 10);
  const name = email.split("@")[0]?.slice(0, 80) || "Miner";
  const user = await createUser({ name, email, passwordHash, country, newsletter: Boolean(body.newsletter) });
  if (!user) return NextResponse.json({ error: "The account could not be saved." }, { status: 500 });
  const response = NextResponse.json({ ok: true, user: { id: user.id, name: user.name, email: user.email } });
  response.cookies.set(SESSION_COOKIE, signSession(user.id), sessionCookieOptions());
  return response;
}
