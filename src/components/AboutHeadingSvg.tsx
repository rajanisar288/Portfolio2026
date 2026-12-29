"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AboutHeadingSvgProps {
  subtitle?: string;
  autoPlay?: boolean;
}

const ABOUT_SCRIPT_STROKES = [
  // o - expressive calligraphic loop overlapping right edge of AB
  {
    id: "o-loop",
    d: "M 316 66 C 284 52, 250 80, 258 114 C 266 142, 310 142, 330 112 C 344 88, 330 60, 298 62",
    width: 11,
  },
  // u - left sweep & cup
  {
    id: "u-cup",
    d: "M 358 68 C 348 98, 344 126, 368 132 C 390 138, 410 110, 424 68",
    width: 10.5,
  },
  // u - right downstroke & exit tail
  {
    id: "u-tail",
    d: "M 424 68 C 416 96, 412 122, 422 132 C 429 138, 442 130, 450 116",
    width: 10,
  },
  // t - tall dynamic stem slashing up like "Limit"
  {
    id: "t-stem",
    d: "M 488 28 C 474 72, 460 118, 464 136 C 468 148, 490 138, 504 122",
    width: 11.5,
  },
  // t - sweeping crossbar overlapping into ME
  {
    id: "t-bar",
    d: "M 444 68 C 468 62, 498 60, 524 66",
    width: 10,
  },
];

export function AboutHeadingSvg({
  subtitle = "FULL STACK ARCHITECT · KARACHI, PAKISTAN",
  autoPlay = false,
}: AboutHeadingSvgProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const filterId = `about-brush-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const leftLetters = el.querySelector<SVGElement>("[data-about-left]");
      const rightLetters = el.querySelector<SVGElement>("[data-about-right]");
      const subEl = el.querySelector<HTMLElement>("[data-about-sub]");
      const paths = Array.from(
        el.querySelectorAll<SVGPathElement>("[data-about-stroke]")
      );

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
                end: "top 30%",
                scrub: 0.7,
              },
            }
      );

      tl.to(leftLetters, { x: 0, opacity: 1, duration: 0.36, ease: "power2.out" }, 0);
      tl.to(rightLetters, { x: 0, opacity: 1, duration: 0.36, ease: "power2.out" }, 0.04);

      paths.forEach((path, idx) => {
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration: 0.26,
            ease: "power1.inOut",
          },
          0.12 + idx * 0.11
        );
      });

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
        aria-label="About Me"
        className="w-full max-w-[420px] sm:max-w-[540px] md:max-w-[640px] h-auto overflow-visible"
      >
        <defs>
          <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.16"
              numOctaves="2"
              seed="11"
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

        {/* Left Heavy Wide Black Block Letters: AB */}
        <g data-about-left>
          <text
            x="258"
            y="126"
            textAnchor="end"
            fill="#0D0D0D"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="900"
            fontSize="78"
            letterSpacing="-2"
            transform="scale(1.12, 0.94) translate(-22, 8)"
          >
            AB
          </text>
        </g>

        {/* Right Heavy Wide Black Block Letters: ME */}
        <g data-about-right>
          <text
            x="498"
            y="126"
            textAnchor="start"
            fill="#0D0D0D"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="900"
            fontSize="78"
            letterSpacing="-2"
            transform="scale(1.12, 0.94) translate(-52, 8)"
          >
            ME
          </text>
        </g>

        {/* Overlapping Hand-Drawn Crimson Brush Script: out */}
        <g filter={`url(#${filterId})`}>
          {ABOUT_SCRIPT_STROKES.map((stroke) => (
            <path
              key={stroke.id}
              data-about-stroke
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

      <p
        data-about-sub
        className="-mt-1 sm:-mt-2 font-[family-name:var(--font-roboto-mono)] text-[10px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#0D0D0D]/70"
      >
        {subtitle}
      </p>
    </div>
  );
}
