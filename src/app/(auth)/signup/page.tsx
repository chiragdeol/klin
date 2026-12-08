import type { Metadata } from "next";
import { AuthPanel } from "@/components/auth-panel";

export const metadata: Metadata = { title: "Sign up" };

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string; mode?: string }>;
}) {
  const params = await searchParams;
  const mode = params.mode === "login" ? "login" : "signup";
  return <AuthPanel mode={mode} packageId={params.package} />;
}
