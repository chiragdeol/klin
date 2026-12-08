import { NextResponse } from "next/server";
import { buyPackage } from "@/lib/db";
import { currentUser } from "@/lib/session";

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Sign up to buy this package." }, { status: 401 });
  const body = (await request.json().catch(() => null)) as { packageId?: number } | null;
  const packageId = Number(body?.packageId);
  if (!Number.isInteger(packageId) || packageId < 1) {
    return NextResponse.json({ error: "Choose a package." }, { status: 400 });
  }
  try {
    await buyPackage(user.id, packageId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The package could not be bought.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
