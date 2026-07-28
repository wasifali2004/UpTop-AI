import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono  = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "UpTop AI — One copilot, every app, full context",
  description:
    "An AI voice copilot that sees your screen and understands what you're doing across every app — then guides or acts on your behalf. Works on Android.",
  keywords: ["AI copilot", "voice assistant", "Android", "screen aware", "productivity", "context"],
  openGraph: {
    title: "UpTop AI — One copilot, every app, full context",
    description: "Your screen finally has a copilot.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geist.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
