import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist_Mono, Lora, Open_Sans } from "next/font/google";
import "./globals.css";

const sans = Open_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Kiln",
    template: "%s · Kiln",
  },
  description: "Mining packages with price, speed, and supply. Save a package on your account.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${display.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#f4efe6] text-[#2a2622]">
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
