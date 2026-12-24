"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

interface PageLoaderProps {
  onComplete: () => void;
}

export function PageLoader({ onComplete }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [readyToExit, setReadyToExit] = useState(false);

  useEffect(() => {
    let pageLoaded = document.readyState === "complete";
    let fontsLoaded = false;
    let rafId = 0;
    let current = 0;
    const startTime = performance.now();
    const minDuration = 1050;

    const onWindowLoad = () => {
      pageLoaded = true;
    };

    if (!pageLoaded) {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fontsLoaded = true;
      });
    } else {
      fontsLoaded = true;
    }

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const timeFraction = Math.min(elapsed / minDuration, 1);
      const isReady = pageLoaded && fontsLoaded;
      const target = isReady
        ? Math.min(100, timeFraction * 100)
        : Math.min(86, timeFraction * 86);

      current += (target - current) * 0.15;
      if (target >= 99.5 && isReady && current > 98.8) {
        current = 100;
      }

      setProgress(Math.round(current));

      if (current >= 100) {
        setReadyToExit(true);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", onWindowLoad);
    };
  }, []);

  useEffect(() => {
    if (!readyToExit) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 280);
    return () => window.clearTimeout(timer);
  }, [readyToExit, onComplete]);

  return (
    <motion.div
      key="page-loader"
      initial={{ opacity: 1 }}
      exit={{
        y: "-100%",
        transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#DCDCDC] text-[#0D0D0D] overflow-hidden select-none"
    >
      {/* Center Progress Readout */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] tracking-[0.26em] uppercase text-[#DC4C3A]">
          {PORTFOLIO_PROFILE.fullName} · {PORTFOLIO_PROFILE.timelineSpan}
        </p>

        <div className="mt-3 flex items-baseline gap-1.5">
          <span className="font-sans text-7xl sm:text-8xl font-bold tracking-tighter tabular-nums text-[#0D0D0D]">
            {String(progress).padStart(3, "0")}
          </span>
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-xl font-semibold text-[#DC4C3A]">
            %
          </span>
        </div>

        <div className="mt-6 h-[2px] w-56 sm:w-72 overflow-hidden bg-[#0D0D0D]/15">
          <div
            className="h-full bg-[#DC4C3A] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Subtle Rising Crimson Wave Strip along bottom of preloader */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 overflow-hidden opacity-90"
      >
        <div className="w-[200%] h-full animate-wave-x-mid">
          <svg
            viewBox="0 0 2880 140"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <path
              d="M0 72 C 240 20, 480 120, 720 72 C 960 20, 1200 120, 1440 72 C 1680 20, 1920 120, 2160 72 C 2400 20, 2640 120, 2880 72 L 2880 140 L 0 140 Z"
              fill="#DC4C3A"
              fillOpacity="0.28"
            />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}
