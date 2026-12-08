import Link from "next/link";
import { Logo } from "@/components/logo";
import { currentUser } from "@/lib/session";

export async function ShopHeader() {
  const user = await currentUser().catch(() => null);
  return (
    <header className="sticky top-0 z-40 border-b border-[#e6dfd2] bg-[#fffdf8]">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center px-4 sm:px-6">
        <Link href="/" aria-label="Kiln home" className="shrink-0">
          <Logo />
        </Link>
        <div className="ml-auto flex items-center gap-4">
          {user ? (
            <form action="/api/auth/logout" method="post">
              <button type="submit" className="text-sm font-semibold text-[#3a3939]">
                Log out
              </button>
            </form>
          ) : (
            <>
              <Link href="/login" className="text-sm font-semibold text-[#3a3939]">
                Log in
              </Link>
              <Link href="/signup" className="inline-flex h-9 items-center rounded-full bg-[#e8b84a] px-4 text-sm font-semibold text-[#1a140c]">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
