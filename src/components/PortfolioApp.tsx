"use client";

import { HeroSection } from "./HeroSection";
import { TopRightCtaButton } from "./TopRightCtaButton";

export function PortfolioApp() {
  return (
    <main className="relative min-h-screen w-full bg-[#DCDCDC] text-[#0D0D0D] selection:bg-[#DC4C3A] selection:text-[#DCDCDC] overflow-x-hidden">
      {/* Fixed Top-Right Theme-Orange Menu Button & Full-Screen Persistent Modal */}
      <TopRightCtaButton />

      {/* Landing Page: Hero Section Only (All Other Sections Live Inside the Menu Modal) */}
      <HeroSection />
    </main>
  );
}
