import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-4xl">That page is not part of Kiln</h1>
      <p className="mt-3 text-[#959595]">The site is the home page, the package catalog, and sign up.</p>
      <Link href="/" className={`${buttonVariants()} mt-6 h-11 px-5`}>
        Back home
      </Link>
    </div>
  );
}
