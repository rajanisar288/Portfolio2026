"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence } from "framer-motion";
import { PageLoader } from "./PageLoader";
import { HeroSection } from "./HeroSection";
import { AboutBentoSection } from "./AboutBentoSection";
import { ExperienceCardStack } from "./ExperienceCardStack";
import { PortfolioSections } from "./PortfolioSections";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function PortfolioApp() {
  const lenisRef = useRef<Lenis | null>(null);
  const [loading, setLoading] = useState(true);

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
  }, []);

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((id: string) => {
    if (id === "home") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, {
        offset: -24,
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <main className="relative min-h-screen w-full bg-[#DCDCDC] text-[#0D0D0D] selection:bg-[#DC4C3A] selection:text-[#DCDCDC]">
      {/* Preloader until page + fonts finish loading */}
      <AnimatePresence>
        {loading && <PageLoader onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {/* 1. HERO */}
      <HeroSection onExplore={handleNavigate} />

      {/* 2. ABOUT (4-Card Editorial Bento Grid) */}
      <AboutBentoSection onExplore={handleNavigate} />

      {/* 3. EXPERIENCE (Scroll-Animated SVG Heading + Flush-Right Black Stacked Deck) */}
      <ExperienceCardStack />

      {/* 4. PROJECTS, SKILLS & CONTACT */}
      <PortfolioSections />
    </main>
  );
}
