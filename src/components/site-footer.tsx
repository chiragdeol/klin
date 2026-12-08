"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";

const columns = [
  {
    title: "Mining",
    links: [
      ["Packages", "/packages"],
      ["Dashboard", "/packages"],
    ],
  },
  {
    title: "Account",
    links: [
      ["Create account", "/signup"],
      ["Log in", "/login"],
      ["Your packages", "/packages"],
    ],
  },
  {
    title: "Learn",
    links: [
      ["What a round is", "/#rounds"],
      ["Blocks found", "/#blocks"],
      ["Questions", "/#faq"],
    ],
  },
  {
    title: "Support",
    links: [
      ["Contact", "/contact"],
      ["Privacy policy", "/privacy"],
      ["Terms and conditions", "/terms"],
    ],
  },
] as const;

const socials = [
  { name: "YouTube", path: "M8 6.5v7l6-3.5-6-3.5Z" },
  { name: "X", path: "M5 5l6 6M11 5 5 11" },
  { name: "Discord", path: "M4.5 6.2c2.2-1 4.8-1 7 0M5.2 10.2c.4.8 1.2 1.3 2.1 1.3h1.4c.9 0 1.7-.5 2.1-1.3" },
  { name: "Reddit", path: "M8 10.2a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z" },
  { name: "Telegram", path: "M4 8.2 12.2 4.8 9.2 12.2 7.6 8.8 4 8.2Z" },
  { name: "Facebook", path: "M9 4.5H7.6C6.2 4.5 6 5.4 6 6.2V7.2H4.8V9H6v3.5h2V9h1.4l.2-1.8H8V6.4c0-.3.2-.4.5-.4H9.6V4.5Z" },
  { name: "LinkedIn", path: "M5 6.5h2.2V12H5V6.5ZM6.1 4.2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM8.4 6.5H10v.8c.3-.5.9-.9 1.7-.9 1.4 0 2 1 2 2.4V12h-2.1V9.2c0-.7-.2-1.2-.9-1.2s-1 .5-1 1.2V12H8.4V6.5Z" },
  { name: "Email", path: "M3.5 5.5h9v6h-9v-6Zm0 0 4.5 3 4.5-3" },
];

export function SiteFooter() {
  const [languageOpen, setLanguageOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [appNote, setAppNote] = useState<string | null>(null);

  return (
    <>
      <footer className="bg-[#100e0c] text-white">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-2 gap-x-6 gap-y-10 px-5 pt-12 pb-10 sm:grid-cols-4 sm:px-8">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-[15px] font-semibold text-white">{column.title}</p>
              <ul className="mt-4 grid gap-2.5">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-sm text-[#bdbdbd] hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/15">
          <div className="mx-auto grid w-full max-w-[1120px] gap-10 px-5 py-9 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_auto_minmax(240px,0.9fr)] lg:items-start lg:gap-8">
            <div>
              <Logo className="text-white" />
              <p className="mt-4 max-w-[340px] text-[13px] leading-[1.55] text-[#9a9a9a]">
                Kiln is a platform for miners. Packages show price, speed, duration, and supply, and can be saved on an account.
              </p>
            </div>

            <div className="lg:px-6">
              <p className="text-sm font-semibold">Mobile App</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <StoreBadge
                  store="Google Play"
                  kicker="Get it on"
                  onClick={() => setAppNote("The Kiln app is not in Google Play. Use the catalog in the browser.")}
                />
                <StoreBadge
                  store="App Store"
                  kicker="Download on the"
                  apple
                  onClick={() => setAppNote("The Kiln app is not in the App Store. Use the catalog in the browser.")}
                />
              </div>
              {appNote ? <p className="mt-2 max-w-[280px] text-xs text-[#9a9a9a]">{appNote}</p> : null}
            </div>

            <div>
              <p className="text-sm font-semibold">Join our community!</p>
              <div className="mt-3 flex flex-wrap gap-2.5 text-[#e8b84a]">
                {socials.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    aria-label={item.name}
                    title={`${item.name} is not connected`}
                    onClick={() => setAppNote(`Kiln does not post on ${item.name}.`)}
                    className="grid size-7 place-items-center"
                  >
                    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d={item.path} stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" />
                    </svg>
                  </button>
                ))}
              </div>
              <div className="relative mt-4 w-[148px]">
                <button
                  type="button"
                  className="flex h-10 w-full items-center justify-between rounded-lg border border-[#e6e6e6] bg-white px-3 text-sm font-medium text-[#222]"
                  onClick={() => setLanguageOpen((open) => !open)}
                  aria-expanded={languageOpen}
                >
                  <span className="flex items-center gap-2">
                    <UkFlag />
                    English
                  </span>
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="text-[#666]">
                    <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </button>
                {languageOpen ? (
                  <div className="absolute bottom-12 left-0 z-20 w-full rounded-lg border border-[#eee] bg-white p-2 text-sm text-[#222] shadow-lg">
                    English is the language of this site.
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1120px] px-5 pt-2 pb-28 sm:px-8 lg:pb-10">
          <p className="text-xs text-[#8d8d8d]">© 2026 Kiln. All rights reserved.</p>
          <p className="mt-2 text-xs text-[#e8c27a]">
            <Link href="/privacy" className="hover:underline">
              Privacy Policy
            </Link>
            <span className="px-1.5">|</span>
            <Link href="/terms" className="hover:underline">
              Terms & Conditions
            </Link>
            <span className="px-1.5">|</span>
            <Link href="/contact" className="hover:underline">
              Contact
            </Link>
          </p>
        </div>
      </footer>

      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3">
        {helpOpen ? (
          <div className="w-[280px] rounded-2xl bg-white p-4 text-sm text-[#3a3939] shadow-[0_16px_50px_rgba(0,0,0,0.25)]">
            <p className="font-semibold">Need help?</p>
            <p className="mt-1 text-[#6b6b6b]">Ask about a package, an account, or the catalog credit. This desk does not move coins.</p>
            <div className="mt-3 grid gap-2">
              <Link href="/contact" className="font-semibold text-[#8d5a1c]" onClick={() => setHelpOpen(false)}>
                Contact
              </Link>
              <Link href="/packages" className="font-semibold text-[#8d5a1c]" onClick={() => setHelpOpen(false)}>
                Open the catalog
              </Link>
            </div>
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => setHelpOpen((open) => !open)}
          className="h-11 rounded-full bg-[#e8b84a] px-5 text-sm font-semibold text-[#1a140c] shadow-[0_8px_20px_rgba(200,150,62,0.35)]"
        >
          Need help?
        </button>
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="grid size-11 place-items-center rounded-full bg-[#2c2c2c] text-white shadow-lg"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 10.5 8 5.5l5 5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </>
  );
}

function StoreBadge({
  kicker,
  store,
  apple,
  onClick,
}: {
  kicker: string;
  store: string;
  apple?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-[42px] items-center gap-2 rounded-lg bg-black px-3 text-left text-white ring-1 ring-white/80"
    >
      {apple ? (
        <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
          <path
            fill="currentColor"
            d="M11.2 8.4c0-1.7 1.4-2.6 1.4-2.6S11.5 4.2 9.8 4.1c-1.2-.1-2.3.7-2.9.7s-1.5-.7-2.5-.7C2.4 4.1.5 5.6.5 8.5c0 1.7.6 3.5 1.4 4.6.6 1 1.4 2 2.4 2 .9 0 1.3-.6 2.6-.6s1.6.6 2.6.6 1.7-1 2.3-1.9c.7-1 1-2 1-2.1-.1 0-1.6-.6-1.6-3.7ZM9.4 3c.5-.7.9-1.6.8-2.5-.9.1-1.9.6-2.5 1.3-.5.6-1 1.6-.8 2.4.9.1 1.9-.5 2.5-1.2Z"
          />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path fill="#34A853" d="M1.2 1.4 9.2 8 1.2 14.6V1.4Z" />
          <path fill="#4285F4" d="m9.2 8 2.2 2.1-8.4 4.8L9.2 8Z" />
          <path fill="#FBBC04" d="M11.4 5.9 9.2 8 3 1.1l8.4 4.8Z" />
          <path fill="#EA4335" d="M14.6 6.7c.5.3.5.9 0 1.2l-3.2 1.8L9.2 8l2.2-2.1 3.2 1.8Z" />
        </svg>
      )}
      <span className="leading-none">
        <span className="block text-[8px] tracking-wide text-white/80 uppercase">{kicker}</span>
        <span className="mt-0.5 block text-[13px] font-semibold">{store}</span>
      </span>
    </button>
  );
}

function UkFlag() {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" className="rounded-[2px] ring-1 ring-black/10">
      <rect width="18" height="12" fill="#012169" />
      <path d="M0 0l18 12M18 0 0 12" stroke="#fff" strokeWidth="2.4" />
      <path d="M0 0l18 12M18 0 0 12" stroke="#C8102E" strokeWidth="1.2" />
      <path d="M9 0v12M0 6h18" stroke="#fff" strokeWidth="4" />
      <path d="M9 0v12M0 6h18" stroke="#C8102E" strokeWidth="2" />
    </svg>
  );
}
