"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ExperienceHeadingSvgProps {
  subtitle?: string;
  autoPlay?: boolean;
}

const SCRIPT_STROKES = [
  // p - vertical stem
  { id: "p-stem", d: "M 234 32 C 225 72, 213 126, 200 176", width: 11.5 },
  // p - upper bowl
  { id: "p-bowl", d: "M 224 68 C 244 46, 276 52, 271 84 C 266 112, 234 124, 214 114", width: 10.5 },
  // e - first loop
  { id: "e1", d: "M 278 102 C 298 100, 328 88, 327 70 C 326 54, 304 52, 290 68 C 276 84, 274 118, 298 128 C 316 135, 334 122, 344 106", width: 10 },
  // r - stem
  { id: "r-stem", d: "M 358 62 C 352 84, 346 108, 342 130", width: 10.5 },
  // r - shoulder flick
  { id: "r-arch", d: "M 352 88 C 362 64, 384 56, 398 66", width: 9.5 },
  // i - stem & flick
  { id: "i-stem", d: "M 416 64 C 410 86, 402 112, 404 126 C 406 134, 418 130, 428 118", width: 10.5 },
  // i - brush dot
  { id: "i-dot", d: "M 424 36 L 419 48", width: 11 },
  // e - second loop
  { id: "e2", d: "M 434 102 C 454 100, 482 88, 481 70 C 480 54, 458 52, 444 68 C 430 84, 428 118, 452 128 C 470 135, 486 122, 496 106", width: 10 },
  // n - stem
  { id: "n-stem", d: "M 505 64 C 499 86, 493 108, 489 130", width: 10.5 },
  // n - arch & exit flick overlapping into CE
  { id: "n-arch", d: "M 498 88 C 512 60, 538 56, 542 78 C 546 98, 536 120, 544 130 C 550 136, 562 126, 570 112", width: 10.5 },
];

export function ExperienceHeadingSvg({
  subtitle = "CAREER JOURNEY · JUN 2021 — OCT 2025",
  autoPlay = false,
}: ExperienceHeadingSvgProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const filterId = `exp-brush-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const leftLetters = el.querySelector<SVGElement>("[data-heading-left]");
      const rightLetters = el.querySelector<SVGElement>("[data-heading-right]");
      const subEl = el.querySelector<HTMLElement>("[data-heading-sub]");
      const paths = Array.from(
        el.querySelectorAll<SVGPathElement>("[data-brush-stroke]")
      );

      // Prepare every crimson brush path for live stroke-drawing animation on scroll
      paths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
          opacity: 0.96,
        });
      });

      gsap.set(leftLetters, { x: -28, opacity: 0 });
      gsap.set(rightLetters, { x: 28, opacity: 0 });
      gsap.set(subEl, { y: 12, opacity: 0, letterSpacing: "0.42em" });

      const tl = gsap.timeline(
        autoPlay
          ? { delay: 0.12 }
          : {
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                end: "top 22%",
                scrub: 0.7,
              },
            }
      );

      // Heavy black EX & CE slide smoothly into anchor positions
      tl.to(leftLetters, { x: 0, opacity: 1, duration: 0.34, ease: "power2.out" }, 0);
      tl.to(rightLetters, { x: 0, opacity: 1, duration: 0.34, ease: "power2.out" }, 0.04);

      // Calligraphic crimson brush strokes draw sequentially left-to-right!
      paths.forEach((path, idx) => {
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration: 0.22,
            ease: "power1.inOut",
          },
          0.12 + idx * 0.075
        );
      });

      // Tracked minimalist caption fades smoothly beneath the SVG wordmark
      tl.to(
        subEl,
        {
          y: 0,
          opacity: 1,
          letterSpacing: "0.28em",
          duration: 0.3,
          ease: "power2.out",
        },
        0.52
      );
    }, el);

    return () => ctx.revert();
  }, [autoPlay]);

  return (
    <div
      ref={containerRef}
      className="flex w-full flex-col items-center justify-center text-center select-none"
    >
      <svg
        viewBox="0 0 760 198"
        fill="none"
        role="img"
        aria-label="Experience"
        className="w-full max-w-[440px] sm:max-w-[560px] md:max-w-[660px] h-auto overflow-visible"
      >
        <defs>
          {/* Organic hand-brushed ink texture filter matching the reference script */}
          <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.16"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="2.2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        {/* Left Heavy Wide Black Block Letters: EX */}
        <g data-heading-left>
          <text
            x="222"
            y="126"
            textAnchor="end"
            fill="#0D0D0D"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="900"
            fontSize="78"
            letterSpacing="-2"
            transform="scale(1.12, 0.94) translate(-22, 8)"
          >
            EX
          </text>
        </g>

        {/* Right Heavy Wide Black Block Letters: CE */}
        <g data-heading-right>
          <text
            x="534"
            y="126"
            textAnchor="start"
            fill="#0D0D0D"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="900"
            fontSize="78"
            letterSpacing="-2"
            transform="scale(1.12, 0.94) translate(-56, 8)"
          >
            CE
          </text>
        </g>

        {/* Overlapping Hand-Drawn Crimson Brush Script: perien (animates stroke-by-stroke on scroll!) */}
        <g filter={`url(#${filterId})`}>
          {SCRIPT_STROKES.map((stroke) => (
            <path
              key={stroke.id}
              data-brush-stroke
              d={stroke.d}
              stroke="#DC4C3A"
              strokeWidth={stroke.width}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          ))}
        </g>
      </svg>

      {/* Crisp Wide-Tracked Subtitle Right Underneath (matching "MAKE EVERYTHING POSSIBLE") */}
      <p
        data-heading-sub
        className="-mt-1 sm:-mt-2 font-[family-name:var(--font-roboto-mono)] text-[10px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#0D0D0D]/70"
      >
        {subtitle}
      </p>
    </div>
  );
}
