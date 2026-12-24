"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE_ITEMS, type ExperienceItem } from "@/data/portfolio";
import { ExperienceHeadingSvg } from "./ExperienceHeadingSvg";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function getCompanyInitials(company: string) {
  const words = company.replace(/[^A-Za-z0-9 ]/g, "").trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return company.slice(0, 1).toUpperCase();
}

export function ExperienceCardStack() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollIndex, setScrollIndex] = useState(0);

  const total = EXPERIENCE_ITEMS.length;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        setScrollIndex(self.progress * (total - 1));
      },
    });

    return () => st.kill();
  }, [total]);

  const activeIdx = Math.min(total - 1, Math.max(0, Math.round(scrollIndex)));
  const activeExp: ExperienceItem = EXPERIENCE_ITEMS[activeIdx];

  const scrollToCard = (targetIdx: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
    const targetY = top + (targetIdx / Math.max(total - 1, 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-label="Work Experience"
      style={{ height: `${total * 118}vh` }}
      className="relative z-10 w-full bg-[#DCDCDC] text-[#0D0D0D]"
    >
      {/* Pinned Full-Viewport Stage */}
      <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden">
        {/* Scroll-Animated SVG Brush-Script Experience Heading */}
        <div className="mx-auto mb-5 sm:mb-7 w-full max-w-6xl px-5 sm:px-8 md:px-12">
          <ExperienceHeadingSvg
            subtitle={`${activeExp.period} · 0${activeIdx + 1} / 0${total}`}
          />
        </div>

        {/* Flush-Right Attached Tall Black Stacked Cards (sleeker reduced width, ZERO right spacing) */}
        <div className="relative ml-auto w-[94%] sm:w-[84%] md:w-[74%] lg:w-[66%] xl:w-[60%] max-w-[920px] pr-0">
          <div className="relative w-full min-h-[430px] sm:min-h-[460px] md:min-h-[480px]">
            {EXPERIENCE_ITEMS.map((exp, idx) => {
              const rel = idx - scrollIndex;
              const isFront = Math.abs(rel) < 0.35;
              const isBehind = rel > 0;
              const isPassed = rel < 0;

              // Attached 100% flush to right edge (transformOrigin: "right center"):
              // Behind cards step downward & scale inward from the left while staying glued to right edge!
              const translateY = isPassed ? rel * 130 : rel * 68;
              const scale = isPassed
                ? 1 + Math.abs(rel) * 0.02
                : Math.max(0.84, 1 - rel * 0.055);
              const opacity = isPassed
                ? Math.max(0, 1 + rel * 1.45)
                : Math.max(0.45, 1 - rel * 0.14);
              const blurPx = isPassed
                ? Math.min(6, Math.abs(rel) * 5)
                : Math.max(0, rel * 2.2);
              const zIndex = 30 - idx;

              return (
                <article
                  key={exp.id}
                  onClick={() => {
                    if (!isFront && isBehind) {
                      scrollToCard(idx);
                    }
                  }}
                  style={{
                    transformOrigin: "right center",
                    transform: `translate3d(0px, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
                    opacity: Number(opacity.toFixed(3)),
                    filter: blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : "none",
                    zIndex,
                    background:
                      "linear-gradient(115deg, #1B1B1B 0%, #111111 48%, #0D0D0D 100%)",
                  }}
                  className={`absolute top-0 left-0 right-0 min-h-[360px] sm:min-h-[400px] md:min-h-[430px] flex items-center rounded-l-[36px] sm:rounded-l-[46px] rounded-r-none text-[#DCDCDC] pl-7 sm:pl-12 md:pl-14 pr-6 sm:pr-12 md:pr-16 py-9 sm:py-12 shadow-[-18px_28px_65px_rgba(13,13,13,0.34)] border-y border-l border-[#DCDCDC]/12 will-change-transform ${
                    isBehind ? "cursor-pointer" : ""
                  }`}
                >
                  <div className="flex w-full flex-col md:flex-row items-start md:items-center gap-7 md:gap-11">
                    {/* Circular Company Monogram / Logo Medallion */}
                    <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 shrink-0 items-center justify-center rounded-full bg-[#DCDCDC] text-[#0D0D0D] shadow-[0_14px_34px_rgba(0,0,0,0.45)] border-4 border-[#DC4C3A]/85">
                      <span className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.04em] text-[#0D0D0D]">
                        {getCompanyInitials(exp.company)}
                      </span>
                      <span className="absolute -bottom-1 right-1 rounded-full bg-[#DC4C3A] px-2.5 py-0.5 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-semibold tracking-wider text-[#DCDCDC]">
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Refined Typography Content */}
                    <div className="min-w-0 flex-1 max-w-4xl">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-sans text-3xl sm:text-4xl md:text-[42px] font-semibold tracking-[-0.03em] leading-none text-[#DCDCDC]">
                          {exp.company}
                        </h3>
                        <span className="rounded-full bg-[#DC4C3A] px-3.5 py-1 font-[family-name:var(--font-roboto-mono)] text-[11px] font-medium tracking-[0.16em] uppercase text-[#DCDCDC]">
                          {exp.period}
                        </span>
                      </div>

                      <p className="mt-2.5 font-[family-name:var(--font-roboto-mono)] text-xs sm:text-sm tracking-[0.12em] uppercase text-[#DCDCDC]/75">
                        {exp.role}
                        <span className="mx-2 text-[#DC4C3A]">·</span>
                        <span className="text-[#DCDCDC]/55">{exp.location}</span>
                      </p>

                      <p className="mt-5 font-sans text-sm sm:text-base md:text-[17px] leading-[1.65] font-normal text-[#DCDCDC]/65">
                        {exp.summary}
                      </p>

                      {/* Key Contributions */}
                      <ul className="mt-5 hidden sm:grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-2 border-t border-[#DCDCDC]/12 pt-4">
                        {exp.highlights.slice(0, 4).map((item, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-2.5 font-sans text-xs sm:text-[13px] leading-relaxed text-[#DCDCDC]/75"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#DC4C3A] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack Tags */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#DCDCDC]/18 bg-[#DCDCDC]/[0.06] px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.08em] text-[#DCDCDC]/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
