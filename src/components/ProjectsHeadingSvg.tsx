"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProjectsHeadingSvgProps {
  subtitle?: string;
  autoPlay?: boolean;
}

const PROJECTS_SCRIPT_STROKES = [
  // o - calligraphic loop overlapping right edge of PR
  {
    id: "o-loop",
    d: "M 284 68 C 254 54, 224 80, 232 112 C 240 138, 280 138, 298 110 C 310 88, 298 62, 268 64",
    width: 11,
  },
  // j - sweeping descender hook
  {
    id: "j-stem",
    d: "M 342 66 C 334 100, 326 144, 314 166 C 306 180, 288 180, 280 168",
    width: 10.5,
  },
  // j - dot
  {
    id: "j-dot",
    d: "M 350 38 L 345 49",
    width: 11,
  },
  // e - flowing cursive loop
  {
    id: "e-loop",
    d: "M 366 102 C 386 100, 414 88, 413 70 C 412 54, 390 52, 376 68 C 362 84, 360 118, 384 128 C 402 135, 420 122, 430 106",
    width: 10,
  },
  // c - open calligraphic curve overlapping into TS
  {
    id: "c-curve",
    d: "M 492 66 C 464 52, 434 74, 438 108 C 442 136, 478 138, 506 116",
    width: 10.5,
  },
];

export function ProjectsHeadingSvg({
  subtitle = "CONFIDENTIAL SYSTEMS · CLICK ANY CARD TO INSPECT",
  autoPlay = false,
}: ProjectsHeadingSvgProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const filterId = `proj-brush-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const leftLetters = el.querySelector<SVGElement>("[data-proj-left]");
      const rightLetters = el.querySelector<SVGElement>("[data-proj-right]");
      const subEl = el.querySelector<HTMLElement>("[data-proj-sub]");
      const paths = Array.from(
        el.querySelectorAll<SVGPathElement>("[data-proj-stroke]")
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

      tl.to(leftLetters, { x: 0, opacity: 1, duration: 0.34, ease: "power2.out" }, 0);
      tl.to(rightLetters, { x: 0, opacity: 1, duration: 0.34, ease: "power2.out" }, 0.04);

      paths.forEach((path, idx) => {
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration: 0.25,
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
        aria-label="Projects"
        className="w-full max-w-[420px] sm:max-w-[540px] md:max-w-[640px] h-auto overflow-visible"
      >
        <defs>
          <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.16"
              numOctaves="2"
              seed="19"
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

        {/* Left Heavy Wide Black Block Letters: PR */}
        <g data-proj-left>
          <text
            x="236"
            y="126"
            textAnchor="end"
            fill="#0D0D0D"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="900"
            fontSize="78"
            letterSpacing="-2"
            transform="scale(1.12, 0.94) translate(-20, 8)"
          >
            PR
          </text>
        </g>

        {/* Right Heavy Wide Black Block Letters: TS */}
        <g data-proj-right>
          <text
            x="496"
            y="126"
            textAnchor="start"
            fill="#0D0D0D"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="900"
            fontSize="78"
            letterSpacing="-2"
            transform="scale(1.12, 0.94) translate(-50, 8)"
          >
            TS
          </text>
        </g>

        {/* Overlapping Hand-Drawn Crimson Brush Script: ojec */}
        <g filter={`url(#${filterId})`}>
          {PROJECTS_SCRIPT_STROKES.map((stroke) => (
            <path
              key={stroke.id}
              data-proj-stroke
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
        data-proj-sub
        className="-mt-1 sm:-mt-2 font-[family-name:var(--font-roboto-mono)] text-[10px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#0D0D0D]/70"
      >
        {subtitle}
      </p>
    </div>
  );
}
