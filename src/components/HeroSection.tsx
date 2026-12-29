"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface HeroSectionProps {
  onExplore?: (id: string) => void;
  inModal?: boolean;
}

interface ScatterFrom {
  x: string;
  y: string;
  rotate: number;
  scale?: number;
}

interface PortraitShard {
  id: string;
  clipPath: string;
  from: ScatterFrom;
  delay: number;
  duration: number;
}

const PORTRAIT_SRC = "/Gemini_Generated_Image_9b743a90f83523c7.jpeg";

/**
 * 8 watertight interlocking polygon shards partitioning [0..100%] x [0..100%].
 * Starts moving immediately on frame 1 from wide viewport positions (left, right,
 * top, bottom) with zero frozen pause, gliding into the exact seamless portrait.
 */
const PORTRAIT_SHARDS: PortraitShard[] = [
  {
    id: "s1",
    clipPath: "polygon(0% 0%, 52% 0%, 46% 11%, 49% 22%, 26% 28%, 0% 24%)",
    from: { x: "-32vw", y: "-34vh", rotate: -34, scale: 0.72 },
    delay: 0,
    duration: 1.75,
  },
  {
    id: "s2",
    clipPath: "polygon(52% 0%, 100% 0%, 100% 25%, 74% 29%, 49% 22%, 46% 11%)",
    from: { x: "56vw", y: "-28vh", rotate: 38, scale: 0.7 },
    delay: 0.04,
    duration: 1.85,
  },
  {
    id: "s3",
    clipPath:
      "polygon(0% 24%, 26% 28%, 49% 22%, 56% 37%, 53% 53%, 24% 47%, 0% 52%)",
    from: { x: "-38vw", y: "14vh", rotate: -26, scale: 0.76 },
    delay: 0.08,
    duration: 1.8,
  },
  {
    id: "s4",
    clipPath:
      "polygon(49% 22%, 74% 29%, 100% 25%, 100% 51%, 78% 46%, 53% 53%, 56% 37%)",
    from: { x: "48vw", y: "8vh", rotate: 31, scale: 0.72 },
    delay: 0.03,
    duration: 1.9,
  },
  {
    id: "s5",
    clipPath:
      "polygon(0% 52%, 24% 47%, 53% 53%, 45% 63%, 48% 73%, 28% 79%, 0% 74%)",
    from: { x: "-28vw", y: "38vh", rotate: 28, scale: 0.74 },
    delay: 0.1,
    duration: 1.82,
  },
  {
    id: "s6",
    clipPath:
      "polygon(53% 53%, 78% 46%, 100% 51%, 100% 75%, 76% 78%, 48% 73%, 45% 63%)",
    from: { x: "58vw", y: "34vh", rotate: -36, scale: 0.7 },
    delay: 0.06,
    duration: 1.88,
  },
  {
    id: "s7",
    clipPath: "polygon(0% 74%, 28% 79%, 48% 73%, 55% 87%, 51% 100%, 0% 100%)",
    from: { x: "-40vw", y: "-12vh", rotate: -32, scale: 0.75 },
    delay: 0.02,
    duration: 1.86,
  },
  {
    id: "s8",
    clipPath:
      "polygon(48% 73%, 76% 78%, 100% 75%, 100% 100%, 51% 100%, 55% 87%)",
    from: { x: "36vw", y: "-38vh", rotate: 29, scale: 0.74 },
    delay: 0.12,
    duration: 1.78,
  },
];

// Silky continuous glide curve — moves immediately on frame 0 with zero stall
const FLUID_EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onExplore, inModal = false }: HeroSectionProps) {
  void onExplore;

  const [showUnified, setShowUnified] = useState(false);
  const [shardsDone, setShardsDone] = useState(false);

  useEffect(() => {
    // Crossfade the single unified portrait cleanly on top right as the last shard settles
    const unifiedTimer = window.setTimeout(() => {
      setShowUnified(true);
    }, 1860);

    // Unmount shard layers only after the unified portrait reaches 100% opacity (zero flicker)
    const cleanupTimer = window.setTimeout(() => {
      setShardsDone(true);
    }, 2200);

    return () => {
      window.clearTimeout(unifiedTimer);
      window.clearTimeout(cleanupTimer);
    };
  }, []);

  const pieceAnimate = (
    from: ScatterFrom,
    delay: number,
    duration = 1.82
  ) => ({
    initial: {
      x: from.x,
      y: from.y,
      rotate: from.rotate,
      scale: from.scale ?? 0.82,
      opacity: 0,
    },
    animate: {
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      opacity: 1,
    },
    transition: {
      duration,
      delay,
      ease: FLUID_EASE,
      opacity: { duration: 0.45, delay, ease: "easeOut" as const },
    },
  });

  return (
    <section
      id={inModal ? undefined : "home"}
      className={`relative z-10 flex w-full items-center justify-center bg-[#DCDCDC] overflow-hidden ${
        inModal
          ? "min-h-full px-4 sm:px-6 md:px-8 py-6"
          : "min-h-screen px-5 sm:px-8 md:px-10 py-6"
      }`}
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 lg:grid-cols-12 items-stretch gap-6 lg:gap-0">
        {/* LEFT SIDE: Portrait starting immediately in motion as 8 wide-scattered shards sharing one GPU texture */}
        <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
          <div
            className={`relative w-full h-[64vh] sm:h-[78vh] lg:h-[90vh] bg-[#DCDCDC] ${
              shardsDone ? "overflow-hidden" : "overflow-visible"
            }`}
          >
            {/* GPU-Lightweight Interlocking Shards (zero initial stall) */}
            {!shardsDone &&
              PORTRAIT_SHARDS.map((shard) => (
                <motion.div
                  key={shard.id}
                  initial={{
                    x: shard.from.x,
                    y: shard.from.y,
                    rotate: shard.from.rotate,
                    scale: shard.from.scale ?? 0.74,
                    opacity: 0,
                  }}
                  animate={{
                    x: 0,
                    y: 0,
                    rotate: 0,
                    scale: 1,
                    opacity: 1,
                  }}
                  transition={{
                    duration: shard.duration,
                    delay: shard.delay,
                    ease: FLUID_EASE,
                    opacity: { duration: 0.4, delay: shard.delay, ease: "easeOut" },
                  }}
                  style={{
                    clipPath: shard.clipPath,
                    WebkitClipPath: shard.clipPath,
                    backgroundImage: `url(${PORTRAIT_SRC})`,
                    backgroundSize: "cover",
                    backgroundPosition: "right center",
                    backgroundRepeat: "no-repeat",
                  }}
                  className="absolute inset-0 z-0 will-change-transform pointer-events-none select-none"
                />
              ))}

            {/* Unified Final Portrait (fades seamlessly on top before shards unmount — zero flicker) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: showUnified ? 1 : 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="absolute inset-0 z-10"
            >
              <Image
                src={PORTRAIT_SRC}
                alt="Nisar Ahmed Portrait"
                fill
                priority
                sizes="(max-width: 1024px) 96vw, 50vw"
                className="object-cover object-right select-none pointer-events-none"
              />
            </motion.div>
          </div>
        </div>

        {/* RIGHT SIDE: Full 90vh Swiss two-tone typography — glides smoothly from all viewport corners with zero initial stall */}
        <div className="lg:col-span-6 flex lg:h-[90vh] items-stretch justify-start lg:pl-2 select-none">
          <h1 className="flex h-full w-full flex-col items-start justify-between text-left font-sans font-black uppercase leading-[0.82] tracking-[-0.055em]">
            {/* Line 1 */}
            <motion.span
              {...pieceAnimate({ x: "-54vw", y: "36vh", rotate: -24 }, 0.02, 1.76)}
              className="block text-[clamp(2.6rem,min(6.7vw,10.8vh),6.3rem)] text-[#0D0D0D] will-change-transform"
            >
              NISAR
            </motion.span>

            {/* Line 2 */}
            <span className="block text-[clamp(2.6rem,min(6.7vw,10.8vh),6.3rem)]">
              <motion.span
                {...pieceAnimate({ x: "36vw", y: "-32vh", rotate: 28 }, 0.05, 1.82)}
                className="inline-block text-[#8B8B8B] will-change-transform"
              >
                AH
              </motion.span>
              <motion.span
                {...pieceAnimate({ x: "-48vw", y: "-24vh", rotate: -22 }, 0.09, 1.88)}
                className="inline-block text-[#0D0D0D] will-change-transform"
              >
                MED
              </motion.span>
            </span>

            {/* Line 3 */}
            <motion.span
              {...pieceAnimate({ x: "42vw", y: "32vh", rotate: 18 }, 0.06, 1.8)}
              className="block text-[clamp(2.35rem,min(6.0vw,9.8vh),5.6rem)] text-[#8B8B8B] will-change-transform"
            >
              FULLSTACK
            </motion.span>

            {/* Line 4 */}
            <span className="block text-[clamp(2.5rem,min(6.4vw,10.4vh),6.0rem)]">
              <motion.span
                {...pieceAnimate({ x: "-52vw", y: "10vh", rotate: -30 }, 0.03, 1.84)}
                className="inline-block text-[#0D0D0D] will-change-transform"
              >
                ANG
              </motion.span>
              <motion.span
                {...pieceAnimate({ x: "34vw", y: "-38vh", rotate: 24 }, 0.11, 1.82)}
                className="inline-block text-[#8B8B8B] will-change-transform"
              >
                ULAR
              </motion.span>
            </span>

            {/* Line 5 */}
            <span className="block text-[clamp(2.6rem,min(6.7vw,10.8vh),6.3rem)]">
              <motion.span
                {...pieceAnimate({ x: "-38vw", y: "40vh", rotate: 26 }, 0.07, 1.78)}
                className="inline-block text-[#8B8B8B] will-change-transform"
              >
                RE
              </motion.span>
              <motion.span
                {...pieceAnimate({ x: "44vw", y: "-14vh", rotate: -28 }, 0.12, 1.9)}
                className="inline-block text-[#0D0D0D] will-change-transform"
              >
                ACT
              </motion.span>
            </span>

            {/* Line 6 */}
            <span className="block text-[clamp(2.35rem,min(6.0vw,9.8vh),5.6rem)]">
              <motion.span
                {...pieceAnimate({ x: "-56vw", y: "-30vh", rotate: 22 }, 0.05, 1.82)}
                className="inline-block text-[#0D0D0D] will-change-transform"
              >
                NEXT
              </motion.span>
              <motion.span
                {...pieceAnimate({ x: "38vw", y: "36vh", rotate: -20 }, 0.1, 1.86)}
                className="inline-block text-[#8B8B8B] will-change-transform"
              >
                ·NODE
              </motion.span>
            </span>

            {/* Line 7 */}
            <span className="block text-[clamp(2.35rem,min(6.0vw,9.8vh),5.6rem)]">
              <motion.span
                {...pieceAnimate({ x: "-42vw", y: "24vh", rotate: -32 }, 0.08, 1.8)}
                className="inline-block text-[#8B8B8B] will-change-transform"
              >
                AI
              </motion.span>
              <motion.span
                {...pieceAnimate({ x: "40vw", y: "-26vh", rotate: 25 }, 0.13, 1.84)}
                className="inline-block text-[#0D0D0D] will-change-transform"
              >
                ·AGENTS
              </motion.span>
            </span>

            {/* Line 8 */}
            <span className="block text-[clamp(2.5rem,min(6.4vw,10.4vh),6.0rem)]">
              <motion.span
                {...pieceAnimate({ x: "-50vw", y: "-8vh", rotate: 30 }, 0.04, 1.82)}
                className="inline-block text-[#8B8B8B] will-change-transform"
              >
                3+
              </motion.span>
              <motion.span
                {...pieceAnimate({ x: "36vw", y: "28vh", rotate: -19 }, 0.11, 1.86)}
                className="inline-block text-[#0D0D0D] will-change-transform"
              >
                YEARS
              </motion.span>
            </span>

            {/* Line 9: Bottom Anchor Word + 3-Line Muted Editorial Caption */}
            <span className="flex items-center justify-start gap-3 sm:gap-4">
              <motion.span
                {...pieceAnimate({ x: "-46vw", y: "-36vh", rotate: -26 }, 0.09, 1.82)}
                className="block text-[clamp(2.6rem,min(6.7vw,10.8vh),6.3rem)] leading-[0.8] text-[#0D0D0D] will-change-transform"
              >
                CODE
              </motion.span>
              <motion.span
                {...pieceAnimate({ x: "38vw", y: "-34vh", rotate: 16 }, 0.14, 1.9)}
                className="flex flex-col text-left font-sans text-[11px] sm:text-[13px] md:text-[15px] font-bold normal-case leading-[1.18] tracking-[-0.02em] text-[#838383] will-change-transform"
              >
                <span>Reliable code &amp; smart scaling</span>
                <span>No 2 AM firefighting · 48 Repos</span>
                <span>Karachi, PK · 2020 — 2026</span>
              </motion.span>
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}
