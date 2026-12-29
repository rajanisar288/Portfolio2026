"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface PageLoaderProps {
  onComplete: () => void;
}

interface FlyingLetter {
  char: string;
  isCrimson?: boolean;
  fromX: number;
  fromY: number;
  rotate: number;
  delay: number;
}

// Each letter of "NISAR AHMED" converges from a distinct direction around the screen!
const NAME_LETTERS: FlyingLetter[] = [
  { char: "N", fromX: -260, fromY: -180, rotate: -28, delay: 0.04 },
  { char: "I", fromX: -80, fromY: 220, rotate: 22, delay: 0.09 },
  { char: "S", fromX: 160, fromY: -240, rotate: -18, delay: 0.14 },
  { char: "A", fromX: -220, fromY: 140, rotate: 26, delay: 0.19 },
  { char: "R", fromX: 280, fromY: -120, rotate: -24, delay: 0.24 },
  { char: " ", fromX: 0, fromY: 0, rotate: 0, delay: 0.26 },
  { char: "A", isCrimson: true, fromX: -180, fromY: -220, rotate: 24, delay: 0.29 },
  { char: "H", isCrimson: true, fromX: 240, fromY: 200, rotate: -22, delay: 0.34 },
  { char: "M", isCrimson: true, fromX: 90, fromY: -260, rotate: 18, delay: 0.39 },
  { char: "E", isCrimson: true, fromX: -240, fromY: 190, rotate: -26, delay: 0.44 },
  { char: "D", isCrimson: true, fromX: 280, fromY: 150, rotate: 28, delay: 0.49 },
];

// Each letter of "LOADING" also flies in from alternating sides right beneath the name!
const LOADING_LETTERS: FlyingLetter[] = [
  { char: "L", fromX: -140, fromY: 90, rotate: -16, delay: 0.46 },
  { char: "O", fromX: 120, fromY: -80, rotate: 18, delay: 0.51 },
  { char: "A", fromX: -110, fromY: -90, rotate: -14, delay: 0.56 },
  { char: "D", fromX: 150, fromY: 100, rotate: 16, delay: 0.61 },
  { char: "I", fromX: -90, fromY: 110, rotate: -18, delay: 0.66 },
  { char: "N", fromX: 110, fromY: -100, rotate: 15, delay: 0.71 },
  { char: "G", fromX: 160, fromY: 85, rotate: -16, delay: 0.76 },
];

export function PageLoader({ onComplete }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [assembled, setAssembled] = useState(false);

  useEffect(() => {
    let pageLoaded = document.readyState === "complete";
    let fontsLoaded = false;
    let rafId = 0;
    let current = 0;
    const startTime = performance.now();
    // Give the flying letter convergence enough time to complete smoothly & look dramatic
    const minDuration = 1950;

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
        : Math.min(88, timeFraction * 88);

      current += (target - current) * 0.14;
      if (target >= 99.5 && isReady && current > 98.8) {
        current = 100;
      }

      setProgress(Math.round(current));

      if (current >= 100) {
        setAssembled(true);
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
    if (!assembled) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 420);
    return () => window.clearTimeout(timer);
  }, [assembled, onComplete]);

  return (
    <motion.div
      key="page-loader"
      initial={{ opacity: 1 }}
      exit={{
        clipPath: "inset(0 0 100% 0)",
        transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
      }}
      style={{ clipPath: "inset(0 0 0% 0)" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D0D0D] text-[#DCDCDC] overflow-hidden select-none px-6"
    >
      {/* Subtle Ambient Crimson Radial Glow in Center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 420px at 50% 50%, rgba(220,76,58,0.14) 0%, transparent 70%)",
        }}
      />

      {/* Center Kinetic Letter Convergence Stage */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Main Wordmark: "NISAR AHMED" assembling from every direction */}
        <div
          aria-label="Nisar Ahmed"
          className="flex flex-wrap items-center justify-center font-sans text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-[-0.04em] leading-none"
        >
          {NAME_LETTERS.map((item, idx) =>
            item.char === " " ? (
              <span key={idx} className="w-4 sm:w-7 md:w-9 inline-block" />
            ) : (
              <motion.span
                key={`${item.char}-${idx}`}
                initial={{
                  x: item.fromX,
                  y: item.fromY,
                  rotate: item.rotate,
                  scale: 1.45,
                  opacity: 0,
                  filter: "blur(8px)",
                }}
                animate={
                  assembled
                    ? {
                        x: 0,
                        y: -6,
                        rotate: 0,
                        scale: 1.03,
                        opacity: 1,
                        filter: "blur(0px)",
                      }
                    : {
                        x: 0,
                        y: 0,
                        rotate: 0,
                        scale: 1,
                        opacity: 1,
                        filter: "blur(0px)",
                      }
                }
                transition={{
                  type: "spring",
                  stiffness: 115,
                  damping: 16,
                  mass: 0.9,
                  delay: assembled ? 0 : item.delay,
                }}
                className={`inline-block will-change-transform ${
                  item.isCrimson ? "text-[#DC4C3A]" : "text-[#DCDCDC]"
                }`}
              >
                {item.char}
              </motion.span>
            )
          )}
        </div>

        {/* Sweeping Crimson Accent Hairline */}
        <div className="mt-6 sm:mt-7 h-[2px] w-56 sm:w-80 md:w-96 overflow-hidden bg-[#DCDCDC]/12">
          <motion.div
            className="h-full bg-[#DC4C3A]"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut", duration: 0.1 }}
          />
        </div>

        {/* Sub-Word: "LOADING" letters also converging from alternating directions + percentage */}
        <div className="mt-5 flex items-center gap-4">
          <div
            aria-label="Loading"
            className="flex items-center gap-1.5 font-[family-name:var(--font-jetbrains-mono)] text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#DCDCDC]/80"
          >
            {LOADING_LETTERS.map((item, idx) => (
              <motion.span
                key={`${item.char}-${idx}`}
                initial={{
                  x: item.fromX,
                  y: item.fromY,
                  rotate: item.rotate,
                  opacity: 0,
                }}
                animate={{
                  x: 0,
                  y: 0,
                  rotate: 0,
                  opacity: 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 125,
                  damping: 17,
                  delay: item.delay,
                }}
                className="inline-block will-change-transform"
              >
                {item.char}
              </motion.span>
            ))}
          </div>

          <span className="font-[family-name:var(--font-roboto-mono)] text-xs sm:text-sm font-medium tabular-nums text-[#DC4C3A]">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>
      </div>
    </motion.div>
  );
}
