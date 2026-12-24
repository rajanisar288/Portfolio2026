"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface HeroSectionProps {
  onExplore?: (id: string) => void;
}

export function HeroSection({ onExplore }: HeroSectionProps) {
  void onExplore;

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen w-full items-center justify-center bg-[#DCDCDC] px-5 sm:px-8 md:px-10 py-6 overflow-hidden"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 lg:grid-cols-12 items-stretch gap-6 lg:gap-0">
        {/* LEFT SIDE: Portrait spanning ~90% viewport height, flush against center */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex items-center justify-center lg:justify-end"
        >
          <div className="relative w-full h-[64vh] sm:h-[78vh] lg:h-[90vh] overflow-hidden bg-[#DCDCDC]">
            <Image
              src="/Gemini_Generated_Image_9b743a90f83523c7.jpeg"
              alt="Nisar Ahmed Portrait"
              fill
              priority
              sizes="(max-width: 1024px) 96vw, 50vw"
              className="object-cover object-right select-none pointer-events-none"
            />
          </div>
        </motion.div>

        {/* RIGHT SIDE: Full 90vh top-to-bottom Swiss two-tone typography flush against portrait */}
        <div className="lg:col-span-6 flex lg:h-[90vh] items-stretch justify-start lg:pl-2 select-none">
          <h1 className="flex h-full w-full flex-col items-start justify-between text-left font-sans font-black uppercase leading-[0.82] tracking-[-0.055em]">
            {/* Line 1 */}
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[clamp(2.6rem,min(6.7vw,10.8vh),6.3rem)] text-[#0D0D0D]"
            >
              NISAR
            </motion.span>

            {/* Line 2 */}
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[clamp(2.6rem,min(6.7vw,10.8vh),6.3rem)]"
            >
              <span className="text-[#8B8B8B]">AH</span>
              <span className="text-[#0D0D0D]">MED</span>
            </motion.span>

            {/* Line 3 */}
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[clamp(2.35rem,min(6.0vw,9.8vh),5.6rem)] text-[#8B8B8B]"
            >
              FULLSTACK
            </motion.span>

            {/* Line 4 */}
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[clamp(2.5rem,min(6.4vw,10.4vh),6.0rem)]"
            >
              <span className="text-[#0D0D0D]">ANG</span>
              <span className="text-[#8B8B8B]">ULAR</span>
            </motion.span>

            {/* Line 5 */}
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[clamp(2.6rem,min(6.7vw,10.8vh),6.3rem)]"
            >
              <span className="text-[#8B8B8B]">RE</span>
              <span className="text-[#0D0D0D]">ACT</span>
            </motion.span>

            {/* Line 6 */}
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[clamp(2.35rem,min(6.0vw,9.8vh),5.6rem)]"
            >
              <span className="text-[#0D0D0D]">NEXT</span>
              <span className="text-[#8B8B8B]">·NODE</span>
            </motion.span>

            {/* Line 7 */}
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[clamp(2.35rem,min(6.0vw,9.8vh),5.6rem)]"
            >
              <span className="text-[#8B8B8B]">AI</span>
              <span className="text-[#0D0D0D]">·AGENTS</span>
            </motion.span>

            {/* Line 8 */}
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[clamp(2.5rem,min(6.4vw,10.4vh),6.0rem)]"
            >
              <span className="text-[#8B8B8B]">3+</span>
              <span className="text-[#0D0D0D]">YEARS</span>
            </motion.span>

            {/* Line 9: Bottom Anchor Word + 3-Line Muted Editorial Caption */}
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-start gap-3 sm:gap-4"
            >
              <span className="block text-[clamp(2.6rem,min(6.7vw,10.8vh),6.3rem)] leading-[0.8] text-[#0D0D0D]">
                CODE
              </span>
              <span className="flex flex-col text-left font-sans text-[11px] sm:text-[13px] md:text-[15px] font-bold normal-case leading-[1.18] tracking-[-0.02em] text-[#838383]">
                <span>Reliable code &amp; smart scaling</span>
                <span>No 2 AM firefighting · 48 Repos</span>
                <span>Karachi, PK · 2020 — 2026</span>
              </span>
            </motion.span>
          </h1>
        </div>
      </div>
    </section>
  );
}
