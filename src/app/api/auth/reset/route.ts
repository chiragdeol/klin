import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { databaseConfigured, findUserByEmail, updatePassword } from "@/lib/db";
import { currentUser } from "@/lib/session";

function passwordOk(password: string) {
  return password.length >= 8 && /[a-z]/.test(password) && /[A-Z]/.test(password) && /\d/.test(password) && /[^A-Za-z0-9]/.test(password);
}

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in to change your password." }, { status: 401 });
  }
  const body = (await request.json().catch(() => null)) as { current?: string; password?: string; confirm?: string } | null;
  const current = body?.current ?? "";
  const password = body?.password ?? "";
  if (!databaseConfigured()) {
    return NextResponse.json({ error: "Accounts stay on the MySQL host. This copy only shows the catalog." }, { status: 503 });
  }
  const row = await findUserByEmail(user.email);
  const hash = row ? String(row.password_hash) : "";
  const matches = hash ? await bcrypt.compare(current, hash) : false;
  if (!row || !matches) {
    return NextResponse.json({ error: "The current password does not match." }, { status: 401 });
  }
  if (!passwordOk(password) || password !== body?.confirm) {
    return NextResponse.json({ error: "Use a new password that meets every rule and matches." }, { status: 400 });
  }
  await updatePassword(user.email, await bcrypt.hash(password, 10));
  return NextResponse.json({ ok: true });
}
