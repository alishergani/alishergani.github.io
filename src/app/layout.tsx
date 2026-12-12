import type { Metadata } from "next";
import { JetBrains_Mono, Onest, Unbounded } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({ subsets: ["latin", "cyrillic"], weight: ["500", "800"], variable: "--font-unbounded", display: "swap" });
const onest = Onest({ subsets: ["latin", "cyrillic"], weight: ["400", "600"], variable: "--font-onest", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin", "cyrillic"], weight: ["400", "700"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Alisher Meldebek — Software Engineer",
  description:
    "Software Engineer from Almaty with 6+ years shipping web products: fintech, marketplaces, travel, LMS and maps. TypeScript, React, Next.js, Node.js, architecture and performance.",
  icons: { icon: "/avatar.jpeg", apple: "/avatar.jpeg", shortcut: "/avatar.jpeg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${unbounded.variable} ${onest.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
