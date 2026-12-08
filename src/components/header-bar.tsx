"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";

export function HeaderBar({
  user,
}: {
  user: { name: string; balance: string } | null;
}) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const tone = onHome ? "text-white" : "text-[#1c1c1c]";

  return (
    <header className={onHome ? "absolute inset-x-0 top-0 z-50 text-white" : "sticky top-0 z-50 border-b border-[#eee] bg-white text-[#1c1c1c]"}>
      <div className="mx-auto flex h-[72px] w-full max-w-[1180px] items-center px-4 sm:px-6">
        <Link href="/" aria-label="Kiln home" className="shrink-0">
          <Logo className={tone} />
        </Link>
        <div className="ml-auto flex items-center gap-3 text-[14px] font-semibold">
          {user ? (
            <form action="/api/auth/logout" method="post">
              <button type="submit" className={tone}>
                Log out
              </button>
            </form>
          ) : (
            <>
              <Link href="/login" className={tone}>
                Log in
              </Link>
              <Link href="/signup" className="inline-flex h-10 items-center rounded-full bg-[#e8b84a] px-4 text-[#1a140c]">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
