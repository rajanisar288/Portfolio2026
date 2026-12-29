"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { SELECTED_PROJECTS, type ProjectItem } from "@/data/portfolio";
import { SkillIcon, getSkillBadgeTheme } from "./SkillIcon";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProjectDetailViewProps {
  project: ProjectItem;
  onBack: () => void;
  onSelectAnother: (project: ProjectItem) => void;
}

const STATIC_METRICS = [
  { label: "Core Latency", value: "< 85ms", detail: "Edge-cached & tuned API responses" },
  { label: "Availability", value: "99.95%", detail: "Zero-downtime rolling releases" },
  { label: "Code Quality", value: "Strict TS", detail: "Typed contracts end-to-end" },
  { label: "Render FPS", value: "60 FPS", detail: "GPU-composited UI transitions" },
];

const STATIC_ARCHITECTURE_PILLARS = [
  {
    code: "ARCH-01",
    title: "Modular Domain Layering",
    detail:
      "Clean separation between UI state, reactive data streams, and domain services so new product capabilities ship without regressions.",
  },
  {
    code: "ARCH-02",
    title: "Resilient Real-Time Sync",
    detail:
      "Optimistic UI updates paired with idempotent backend workflows, structured retries, and live state reconciliation across clients.",
  },
  {
    code: "ARCH-03",
    title: "Production Observability",
    detail:
      "Structured telemetry, strict boundary validation, and predictable error recovery engineered to prevent 2 AM firefighting.",
  },
];

export function ProjectDetailView({
  project,
  onBack,
  onSelectAnother,
}: ProjectDetailViewProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const currentIdx = SELECTED_PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject =
    SELECTED_PROJECTS[(currentIdx + 1) % SELECTED_PROJECTS.length] ??
    SELECTED_PROJECTS[0];

  // Scoped Lenis Smooth Scroll + GSAP ScrollTrigger Animations on the #DC4C3A Orange Canvas
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    wrapper.scrollTop = 0;

    const lenis = new Lenis({
      wrapper,
      content,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1. Immediate Hero Case-Study Entrance
      const heroItems = content.querySelectorAll("[data-pd-hero]");
      gsap.fromTo(
        heroItems,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      // 2. Scroll-Triggered Reveal Blocks
      const revealBlocks = content.querySelectorAll<HTMLElement>("[data-pd-reveal]");
      revealBlocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: {
              trigger: block,
              scroller: wrapper,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // 3. Staggered Feature Cards on Scroll
      const featureCards = content.querySelectorAll<HTMLElement>("[data-pd-feature]");
      if (featureCards.length > 0) {
        gsap.fromTo(
          featureCards,
          { y: 36, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: featureCards[0],
              scroller: wrapper,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // 4. Scrubbed Horizontal Progress Line on Scroll
      const progressBar = wrapper.querySelector<HTMLElement>("[data-pd-progress]");
      if (progressBar) {
        gsap.fromTo(
          progressBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: content,
              scroller: wrapper,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.25,
            },
          }
        );
      }
    }, content);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [project.id]);

  return (
    <div
      ref={wrapperRef}
      data-lenis-prevent
      className="relative h-full w-full overflow-y-auto bg-[#DC4C3A] text-[#0D0D0D] selection:bg-[#0D0D0D] selection:text-[#DCDCDC]"
    >
      {/* Top Scroll Progress Accent Line */}
      <div
        aria-hidden="true"
        className="sticky top-0 left-0 right-0 z-40 h-[3px] w-full bg-[#0D0D0D]/15"
      >
        <div
          data-pd-progress
          className="h-full w-full origin-left bg-[#0D0D0D] will-change-transform"
        />
      </div>

      <div ref={contentRef} className="w-full pb-24">
        {/* TOP NAVIGATION STRIP */}
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 md:px-12 pt-8 sm:pt-12 pr-28 sm:pr-36">
          <button
            type="button"
            onClick={onBack}
            data-pd-hero
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#0D0D0D] px-4 sm:px-5 py-2.5 font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold tracking-[0.12em] uppercase text-[#DCDCDC] shadow-[0_10px_28px_rgba(13,13,13,0.28)] hover:bg-[#1a1a1a] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#DC4C3A] transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to Projects</span>
          </button>

          <span
            data-pd-hero
            className="hidden md:inline-flex items-center gap-2 font-[family-name:var(--font-roboto-mono)] text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0D0D0D]/75"
          >
            <span>CASE STUDY</span>
            <span>·</span>
            <span>0{currentIdx + 1} / 0{SELECTED_PROJECTS.length}</span>
          </span>
        </div>

        {/* HERO CASE-STUDY HEADER ON THEME ORANGE */}
        <header className="mx-auto mt-10 sm:mt-14 w-full max-w-6xl px-5 sm:px-8 md:px-12">
          <div data-pd-hero className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0D] px-3.5 py-1.5 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#DCDCDC]">
              <Lock className="h-3 w-3 text-[#DC4C3A]" />
              <span>{project.category}</span>
            </span>
            <span className="rounded-full border border-[#0D0D0D]/30 bg-[#0D0D0D]/[0.08] px-3.5 py-1.5 font-[family-name:var(--font-roboto-mono)] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0D0D0D]">
              {project.year}
            </span>
            <span className="rounded-full border border-[#0D0D0D]/30 bg-[#0D0D0D]/[0.08] px-3.5 py-1.5 font-[family-name:var(--font-roboto-mono)] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0D0D0D]">
              {project.platform === "mobile" ? "Mobile Application" : "Web Platform"}
            </span>
          </div>

          <h1
            data-pd-hero
            className="mt-6 max-w-4xl font-sans text-4xl sm:text-6xl md:text-[64px] font-black leading-[0.98] tracking-[-0.04em] text-[#0D0D0D]"
          >
            {project.title}
          </h1>

          <p
            data-pd-hero
            className="mt-6 max-w-3xl font-sans text-base sm:text-lg md:text-xl leading-[1.68] font-medium text-[#0D0D0D]/80"
          >
            {project.description} Designed under strict NDA with modular
            architecture, clean component boundaries, and production-hardened
            performance from initial spec to deployment.
          </p>

          {/* 4 KPI IMPACT TILES (SCULPTED OBSIDIAN CARDS ON THEME ORANGE) */}
          <div
            data-pd-hero
            className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4"
          >
            {STATIC_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl bg-[#0D0D0D] text-[#DCDCDC] p-5 sm:p-6 shadow-[0_18px_40px_rgba(13,13,13,0.26)]"
              >
                <p className="font-[family-name:var(--font-roboto-mono)] text-[10px] tracking-[0.18em] uppercase text-[#DCDCDC]/55">
                  {metric.label}
                </p>
                <p className="mt-2 font-sans text-2xl sm:text-3xl font-black tracking-[-0.03em] text-[#DC4C3A]">
                  {metric.value}
                </p>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#DCDCDC]/68">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </header>

        {/* SYSTEM BLUEPRINT VISUAL SHOWCASE */}
        <section
          data-pd-reveal
          className="mx-auto mt-14 sm:mt-18 w-full max-w-6xl px-5 sm:px-8 md:px-12"
        >
          <div className="relative overflow-hidden rounded-[30px] bg-[#0D0D0D] text-[#DCDCDC] p-7 sm:p-10 md:p-12 shadow-[0_30px_76px_rgba(13,13,13,0.34)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.1]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #DCDCDC 1px, transparent 1px), linear-gradient(to bottom, #DCDCDC 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -bottom-12 font-sans text-[190px] sm:text-[250px] font-black leading-none tracking-[-0.06em] text-[#DC4C3A]/[0.1] select-none"
            >
              0{currentIdx + 1}
            </span>

            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DC4C3A]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>SYSTEM OVERVIEW · CONFIDENTIAL BUILD</span>
                </span>
                <h2 className="mt-3 font-sans text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#F2F2F0]">
                  Built for speed, clarity &amp; real-world scale.
                </h2>
                <p className="mt-3 font-sans text-sm sm:text-[15px] leading-relaxed text-[#DCDCDC]/68">
                  Because client repositories and brand assets are protected
                  under NDA, this case study focuses on the architecture,
                  interaction patterns, engineering decisions, and measurable
                  features delivered in production.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto">
                {[
                  { icon: Layers, title: "Frontend", sub: "Reactive UI & Motion" },
                  { icon: Cpu, title: "Services", sub: "Typed APIs & Queues" },
                  { icon: ShieldCheck, title: "Delivery", sub: "CI/CD & Observability" },
                ].map((node) => (
                  <div
                    key={node.title}
                    className="rounded-2xl border border-[#DCDCDC]/12 bg-[#161616] px-5 py-4"
                  >
                    <node.icon className="h-5 w-5 text-[#DC4C3A]" />
                    <p className="mt-3 font-sans text-sm font-bold text-[#F2F2F0]">
                      {node.title}
                    </p>
                    <p className="mt-0.5 font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#DCDCDC]/55">
                      {node.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 01: CHALLENGE & ENGINEERING SOLUTION */}
        <section
          data-pd-reveal
          className="mx-auto mt-16 sm:mt-20 w-full max-w-6xl px-5 sm:px-8 md:px-12"
        >
          <div className="flex items-center justify-between border-b border-[#0D0D0D]/25 pb-4 font-[family-name:var(--font-roboto-mono)] text-[11px] font-bold tracking-[0.2em] uppercase text-[#0D0D0D]">
            <span>01 / CONTEXT</span>
            <span className="text-[#0D0D0D]/65">CHALLENGE &amp; EXECUTION</span>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-[24px] bg-[#0D0D0D] text-[#DCDCDC] p-7 sm:p-8 shadow-[0_20px_50px_rgba(13,13,13,0.24)]">
              <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold tracking-[0.16em] uppercase text-[#DCDCDC]/55">
                THE CHALLENGE
              </p>
              <h3 className="mt-3 font-sans text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[#F2F2F0]">
                Eliminating bottlenecks in complex workflows
              </h3>
              <p className="mt-3 font-sans text-sm sm:text-[15px] leading-[1.7] text-[#DCDCDC]/70">
                Users needed immediate responsiveness while working across dense
                datasets, real-time updates, and multi-step interactions without
                layout jank, stale state, or fragile integrations.
              </p>
            </div>

            <div className="rounded-[24px] bg-[#DCDCDC] text-[#0D0D0D] p-7 sm:p-8 shadow-[0_20px_50px_rgba(13,13,13,0.18)]">
              <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold tracking-[0.16em] uppercase text-[#DC4C3A]">
                THE SOLUTION
              </p>
              <h3 className="mt-3 font-sans text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[#0D0D0D]">
                Predictable state + fluid component architecture
              </h3>
              <p className="mt-3 font-sans text-sm sm:text-[15px] leading-[1.7] text-[#0D0D0D]/72">
                Engineered modular feature slices backed by strict TypeScript
                contracts, reactive data pipelines, and GPU-friendly rendering
                so every screen stayed crisp under heavy production loads.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 02: CORE FEATURES DELIVERED */}
        <section className="mx-auto mt-16 sm:mt-20 w-full max-w-6xl px-5 sm:px-8 md:px-12">
          <div
            data-pd-reveal
            className="flex items-center justify-between border-b border-[#0D0D0D]/25 pb-4 font-[family-name:var(--font-roboto-mono)] text-[11px] font-bold tracking-[0.2em] uppercase text-[#0D0D0D]"
          >
            <span>02 / DELIVERABLES</span>
            <span className="text-[#0D0D0D]/65">KEY FEATURES SHIPPED</span>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {project.features.map((feat, idx) => (
              <div
                key={idx}
                data-pd-feature
                className="group relative flex flex-col justify-between rounded-[24px] bg-[#0D0D0D] text-[#DCDCDC] p-7 shadow-[0_20px_50px_rgba(13,13,13,0.24)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold tracking-[0.14em] text-[#DC4C3A]">
                      FEATURE 0{idx + 1}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-[#DC4C3A]" />
                  </div>
                  <p className="mt-4 font-sans text-base sm:text-[17px] font-semibold leading-[1.55] text-[#F2F2F0]">
                    {feat}
                  </p>
                </div>

                <div className="mt-6 h-[2px] w-10 bg-[#DC4C3A]/60 group-hover:w-full transition-all duration-300" />
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03: ARCHITECTURE PILLARS & TECH STACK */}
        <section
          data-pd-reveal
          className="mx-auto mt-16 sm:mt-20 w-full max-w-6xl px-5 sm:px-8 md:px-12"
        >
          <div className="flex items-center justify-between border-b border-[#0D0D0D]/25 pb-4 font-[family-name:var(--font-roboto-mono)] text-[11px] font-bold tracking-[0.2em] uppercase text-[#0D0D0D]">
            <span>03 / ARCHITECTURE</span>
            <span className="text-[#0D0D0D]/65">STACK &amp; ENGINEERING</span>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-4">
              {STATIC_ARCHITECTURE_PILLARS.map((pillar) => (
                <div
                  key={pillar.code}
                  className="rounded-2xl bg-[#0D0D0D] text-[#DCDCDC] p-6 shadow-[0_16px_42px_rgba(13,13,13,0.22)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-md bg-[#DC4C3A]/20 px-2.5 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold tracking-[0.14em] text-[#DC4C3A]">
                      {pillar.code}
                    </span>
                    <h3 className="font-sans text-lg font-bold text-[#F2F2F0]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#DCDCDC]/68">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 rounded-[24px] bg-[#0D0D0D] text-[#DCDCDC] p-7 flex flex-col justify-between shadow-[0_20px_50px_rgba(13,13,13,0.26)]">
              <div>
                <div className="flex items-center gap-2 text-[#DC4C3A]">
                  <Zap className="h-4 w-4" />
                  <span className="font-[family-name:var(--font-roboto-mono)] text-[11px] font-semibold tracking-[0.18em] uppercase">
                    TECHNOLOGY STACK
                  </span>
                </div>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#DCDCDC]/68">
                  Core frameworks, libraries, and runtime services engineered
                  into this production system:
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {project.stack.map((tech) => {
                    const theme = getSkillBadgeTheme(tech);
                    return (
                      <div
                        key={tech}
                        className="inline-flex items-center gap-2.5 rounded-full border border-[#DCDCDC]/14 bg-[#171717] pl-2 pr-4 py-1.5"
                      >
                        <span
                          style={{
                            backgroundColor: theme.bg,
                            color: theme.fg,
                          }}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full shrink-0"
                        >
                          <SkillIcon name={tech} className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-medium text-[#DCDCDC]">
                          {tech}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 border-t border-[#DCDCDC]/12 pt-4 font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#DCDCDC]/45">
                Smooth-scrolled via Lenis · Animated via GSAP ScrollTrigger
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER: NEXT PROJECT / BACK TO GRID */}
        <footer
          data-pd-reveal
          className="mx-auto mt-16 sm:mt-20 w-full max-w-6xl px-5 sm:px-8 md:px-12"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-[26px] bg-[#0D0D0D] text-[#DCDCDC] p-7 sm:p-9 shadow-[0_24px_60px_rgba(13,13,13,0.3)]">
            <div>
              <p className="font-[family-name:var(--font-roboto-mono)] text-[10px] tracking-[0.2em] uppercase text-[#DC4C3A]">
                NEXT CASE STUDY
              </p>
              <h3 className="mt-2 font-sans text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[#F2F2F0]">
                {nextProject.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-full border border-[#DCDCDC]/22 px-5 py-3 font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold tracking-[0.12em] uppercase text-[#DCDCDC] hover:border-[#DC4C3A] hover:text-[#DC4C3A] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Projects</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectAnother(nextProject)}
                className="inline-flex items-center gap-2 rounded-full bg-[#DC4C3A] px-6 py-3 font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold tracking-[0.12em] uppercase text-[#0D0D0D] hover:bg-[#e55947] transition-colors cursor-pointer"
              >
                <span>Open Next</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
