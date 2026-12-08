import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms and conditions" };

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl">Terms and conditions</h1>
      <p className="mt-4 text-base leading-7 text-[#6b6b6b]">
        Kiln lists mining packages. An account can save an order. Prices, speed, and supply are the values shown on each package and can change in the database. One person should keep one account. Country, terms, and the newsletter choice are recorded when you create the account.
      </p>
    </article>
  );
}
