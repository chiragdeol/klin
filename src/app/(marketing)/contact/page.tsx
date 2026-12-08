import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl">Contact</h1>
      <p className="mt-4 text-base leading-7 text-[#6b6b6b]">
        Questions about a package, a balance, or an order are answered from the catalog and the MySQL rows behind it. There is no support inbox on this server.
      </p>
      <p className="mt-4">
        <Link href="/packages" className="font-semibold text-[#8d5a1c]">
          Open the catalog
        </Link>
      </p>
    </article>
  );
}
