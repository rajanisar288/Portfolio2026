"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

interface AboutBentoSectionProps {
  onExplore?: (id: string) => void;
}

/** Sculpted editorial crowned chess piece (crimson & obsidian) echoing the reference bento card */
function CrownedChessSculpture() {
  return (
    <svg
      viewBox="0 0 140 210"
      fill="none"
      className="h-44 sm:h-48 w-auto drop-shadow-[0_14px_24px_rgba(13,13,13,0.18)] select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="chess-body" x1="36" y1="60" x2="108" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A2A2A" />
          <stop offset="45%" stopColor="#141414" />
          <stop offset="100%" stopColor="#090909" />
        </linearGradient>
        <linearGradient id="chess-crown" x1="48" y1="14" x2="96" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EE6A58" />
          <stop offset="55%" stopColor="#DC4C3A" />
          <stop offset="100%" stopColor="#A83223" />
        </linearGradient>
        <radialGradient id="chess-spec" cx="35%" cy="30%" r="55%">
          <stop offset="0%" stopColor="#DCDCDC" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#DCDCDC" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Crimson Architectural Crown */}
      <path
        d="M52 52 L44 26 L60 36 L70 16 L80 36 L96 26 L88 52 Z"
        fill="url(#chess-crown)"
      />
      <circle cx="70" cy="12" r="4" fill="#DC4C3A" />
      <circle cx="44" cy="24" r="3" fill="#DC4C3A" />
      <circle cx="96" cy="24" r="3" fill="#DC4C3A" />
      <rect x="50" y="50" width="40" height="6" rx="3" fill="#B63626" />

      {/* Chess Pawn Head Sphere */}
      <circle cx="70" cy="76" r="22" fill="url(#chess-body)" />
      <circle cx="70" cy="76" r="22" fill="url(#chess-spec)" />

      {/* Collar Ring */}
      <rect x="46" y="96" width="48" height="9" rx="4.5" fill="#262626" />

      {/* Sculpted Tapered Pedestal Body */}
      <path
        d="M54 105 C52 134, 42 158, 34 176 L106 176 C98 158, 88 134, 86 105 Z"
        fill="url(#chess-body)"
      />
      {/* Subtle Specular Highlight along Left Edge */}
      <path
        d="M58 108 C56 134, 48 156, 42 172"
        stroke="#DCDCDC"
        strokeOpacity="0.22"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Stepped Circular Base */}
      <rect x="26" y="175" width="88" height="12" rx="6" fill="#1D1D1D" />
      <rect x="20" y="186" width="100" height="14" rx="7" fill="#0D0D0D" />
      <ellipse cx="70" cy="203" rx="48" ry="4" fill="#0D0D0D" fillOpacity="0.18" />
    </svg>
  );
}

/** Crisp minimalist editorial engineering diagram visual for Card 1 top inset */
function CraftArchitectureVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[18px] bg-[#D4D4D4]/70 p-5 border border-[#0D0D0D]/10">
      <div className="flex items-center justify-between font-[family-name:var(--font-jetbrains-mono)] text-[9px] tracking-[0.18em] uppercase text-[#0D0D0D]/55">
        <span>NISAR · ARCH</span>
        <span className="inline-flex items-center gap-1 text-[#DC4C3A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#DC4C3A]" />
          2020–2026
        </span>
      </div>

      {/* Sculptural Minimal Code & Layer Composition */}
      <div className="my-auto flex flex-col items-center justify-center py-4">
        <div className="relative flex h-32 w-32 items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-[#0D0D0D]/12" />
          <div className="absolute inset-3 rounded-full border border-dashed border-[#DC4C3A]/45" />
          <div className="relative flex h-20 w-20 flex-col items-center justify-center rounded-2xl bg-[#0D0D0D] text-[#DCDCDC] shadow-[0_18px_36px_rgba(13,13,13,0.22)]">
            <span className="font-sans text-2xl font-black tracking-[-0.04em]">
              NA
            </span>
            <span className="mt-0.5 h-1 w-6 rounded-full bg-[#DC4C3A]" />
          </div>
          {/* Orbiting Mini Stack Chips */}
          <span className="absolute -top-1 right-1 rounded-full bg-[#DC4C3A] px-2 py-0.5 font-[family-name:var(--font-jetbrains-mono)] text-[8px] font-semibold text-[#DCDCDC] shadow-sm">
            NEXT.JS
          </span>
          <span className="absolute -bottom-1 left-0 rounded-full bg-[#0D0D0D] px-2 py-0.5 font-[family-name:var(--font-jetbrains-mono)] text-[8px] font-semibold text-[#DCDCDC] shadow-sm">
            ANGULAR
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#0D0D0D]/10 pt-3 font-[family-name:var(--font-roboto-mono)] text-[9px] tracking-[0.14em] uppercase text-[#0D0D0D]/55">
        <span>{PORTFOLIO_PROFILE.githubStats.publicRepos} REPOS</span>
        <span>3+ YEARS</span>
      </div>
    </div>
  );
}

/** Sleek top header graphic for Card 2 (Collaboration & Production Systems) */
function CollaborationBannerVisual() {
  return (
    <div className="relative h-32 sm:h-36 w-full overflow-hidden bg-[#121212] px-5 py-4 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 75% 25%, #DC4C3A 0%, transparent 55%), linear-gradient(to right, rgba(220,220,220,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,220,220,0.08) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 24px 24px, 24px 24px",
        }}
      />
      <div className="relative z-10 flex items-center justify-between font-[family-name:var(--font-jetbrains-mono)] text-[9px] tracking-[0.18em] uppercase text-[#DCDCDC]/70">
        <span>PRODUCTION TEAMS</span>
        <span className="text-[#DC4C3A]">LIVE · SCALED</span>
      </div>
      <div className="relative z-10 flex flex-wrap items-center gap-1.5">
        {["Cipherslab LLC", "Crekey Solutions", "Poulta Inc."].map((co) => (
          <span
            key={co}
            className="rounded-full border border-[#DCDCDC]/20 bg-[#DCDCDC]/10 px-2.5 py-1 font-[family-name:var(--font-roboto-mono)] text-[9px] font-medium text-[#DCDCDC] backdrop-blur-sm"
          >
            {co}
          </span>
        ))}
      </div>
    </div>
  );
}

export function AboutBentoSection({ onExplore }: AboutBentoSectionProps) {
  return (
    <section
      id="about"
      aria-label="About Nisar Ahmed"
      className="relative z-10 w-full bg-[#DCDCDC] text-[#0D0D0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
        {/* 4-Card Asymmetric Editorial Bento Grid matching reference layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* ============================================================
            CARD 1 (LEFT FULL-HEIGHT SPAN): Visual Inset + Bio + Black Pill CTA
           ============================================================ */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 lg:row-span-2 flex flex-col justify-between rounded-[26px] bg-[#DCDCDC] p-5 sm:p-6 border border-[#0D0D0D]/15 shadow-[0_14px_34px_rgba(13,13,13,0.07)] transition-transform duration-300 hover:-translate-y-1"
        >
          {/* Top White/Light Visual Frame */}
          <div className="h-56 sm:h-64 w-full">
            <CraftArchitectureVisual />
          </div>

          {/* Crisp Editorial Copy */}
          <div className="mt-6">
            <p className="font-sans text-lg sm:text-[21px] font-medium leading-[1.34] tracking-[-0.02em] text-[#0D0D0D]">
              Engineered with clean architecture to deliver fast, scalable apps
              and zero 2 AM firefighting.
            </p>

            {/* Exact Reference Pill CTA (Black pill + circular white right arrow) */}
            <button
              type="button"
              onClick={() => onExplore?.("projects")}
              className="group mt-6 inline-flex items-center gap-3.5 rounded-full bg-[#0D0D0D] pl-5 pr-2 py-2 text-xs font-medium tracking-[0.04em] text-[#DCDCDC] hover:bg-[#DC4C3A] transition-colors cursor-pointer"
            >
              <span>Explore Work</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F3] text-[#0D0D0D] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </motion.article>

        {/* ============================================================
            CARD 2 (TOP MIDDLE): Top Visual Bleed + Two-Tone Black/Grey Text
           ============================================================ */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 flex flex-col justify-between overflow-hidden rounded-[26px] bg-[#DCDCDC] border border-[#0D0D0D]/15 shadow-[0_14px_34px_rgba(13,13,13,0.07)] transition-transform duration-300 hover:-translate-y-1"
        >
          <CollaborationBannerVisual />

          <div className="p-5 sm:p-6">
            <p className="font-sans text-lg sm:text-[20px] font-medium leading-[1.32] tracking-[-0.02em]">
              <span className="text-[#0D0D0D]">Trusted across </span>
              <span className="text-[#8B8B8B]">
                AI-driven studios, AgTech platforms &amp; full-stack product teams.
              </span>
            </p>
          </div>
        </motion.article>

        {/* ============================================================
            CARD 3 (TOP RIGHT): Big Percentage Stat Left + Crowned Sculpture Right
           ============================================================ */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 relative flex items-end justify-between overflow-hidden rounded-[26px] bg-[#DCDCDC] p-5 sm:p-6 min-h-[240px] border border-[#0D0D0D]/15 shadow-[0_14px_34px_rgba(13,13,13,0.07)] transition-transform duration-300 hover:-translate-y-1"
        >
          <div className="relative z-10 max-w-[58%] pb-1">
            <p className="font-sans text-5xl sm:text-6xl font-semibold tracking-[-0.04em] leading-none text-[#0D0D0D]">
              98%
            </p>
            <p className="mt-2 font-sans text-xs sm:text-[13px] leading-snug text-[#838383]">
              Web Dev Test Distinction at DIC · Math Cup &amp; Medals.
            </p>
          </div>

          <div className="relative z-10 -mr-2 -mb-4 shrink-0">
            <CrownedChessSculpture />
          </div>
        </motion.article>

        {/* ============================================================
            CARD 4 (BOTTOM RIGHT WIDE — spans 8 cols): Two-Tone Statement + Portrait Right
           ============================================================ */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8 relative flex flex-col sm:flex-row items-start sm:items-end justify-between overflow-hidden rounded-[26px] bg-[#DCDCDC] min-h-[260px] sm:min-h-[280px] border border-[#0D0D0D]/15 shadow-[0_14px_34px_rgba(13,13,13,0.07)] transition-transform duration-300 hover:-translate-y-1"
        >
          {/* Left Editorial Statement + Compact Education/Interests Pills */}
          <div className="relative z-10 flex flex-col justify-between p-6 sm:p-7 sm:max-w-[60%] h-full gap-5">
            <div className="flex flex-wrap gap-1.5">
              {PORTFOLIO_PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full bg-[#0D0D0D]/[0.06] border border-[#0D0D0D]/10 px-2.5 py-0.5 font-[family-name:var(--font-jetbrains-mono)] text-[9.5px] text-[#0D0D0D]/75"
                >
                  {interest}
                </span>
              ))}
            </div>

            <div>
              <p className="font-sans text-xl sm:text-2xl md:text-[26px] font-medium leading-[1.28] tracking-[-0.025em]">
                <span className="text-[#0D0D0D]">
                  Transforms complex ideas into{" "}
                </span>
                <span className="text-[#8B8B8B]">
                  responsive interfaces, real-time APIs &amp; AI-powered tools.
                </span>
              </p>

              <p className="mt-3 font-[family-name:var(--font-roboto-mono)] text-[10px] tracking-[0.14em] uppercase text-[#0D0D0D]/55">
                DIC Diploma (DIT) · Mehran College (Pre-Eng) · English &amp; Urdu
              </p>
            </div>
          </div>

          {/* Right Side Seamless Portrait Bleed on exact #DCDCDC match */}
          <div className="relative sm:absolute sm:right-0 sm:bottom-0 sm:top-0 w-full sm:w-[42%] h-56 sm:h-full overflow-hidden bg-[#DCDCDC] pointer-events-none select-none">
            <Image
              src="/Gemini_Generated_Image_9b743a90f83523c7.jpeg"
              alt="Nisar Ahmed Profile"
              fill
              sizes="(max-width: 640px) 100vw, 320px"
              className="object-cover object-right"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#DCDCDC] to-transparent"
            />
          </div>
        </motion.article>
        </div>
      </div>
    </section>
  );
}
