import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl">Privacy policy</h1>
      <p className="mt-4 text-base leading-7 text-[#6b6b6b]">
        Kiln stores the name derived from your email, the email itself, a password hash, the country you select, whether you asked for news, your account credit, and the packages you save. The session cookie keeps you signed in on this site. Orders stay in the MySQL database on the host you choose. Kiln does not sell that data and does not send it to anyone else.
      </p>
    </article>
  );
}
