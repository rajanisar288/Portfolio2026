import type { Metadata } from "next";
import { Inter, Roboto_Mono, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NISAR AHMED — Full Stack & Front-End Developer (2020 — 2026)",
  description:
    "Portfolio of Nisar Ahmed — Full Stack & Front-End Developer specializing in Angular, React, Next.js, TypeScript, Node.js, and AI-driven web systems.",
  authors: [{ name: "Nisar Ahmed", url: "https://github.com/rajanisar288" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${robotoMono.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="antialiased bg-[#DCDCDC] text-[#0D0D0D] font-sans"
      >
        {children}
      </body>
    </html>
  );
}
