"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  PORTFOLIO_PROFILE,
  SKILL_GROUPS,
  SOCIAL_LINKS,
  type ProjectItem,
} from "@/data/portfolio";
import { HeroSection } from "./HeroSection";
import { AboutBentoSection } from "./AboutBentoSection";
import { ExperienceCardStack } from "./ExperienceCardStack";
import { ProjectsBentoGrid } from "./ProjectsBentoGrid";
import { SkillIcon } from "./SkillIcon";

export type MenuSectionId =
  | "home"
  | "about"
  | "experience"
  | "projects"
  | "skills"
  | "contact";

const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;

function ModalSkillsView() {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12 py-16 sm:py-20 text-[#0D0D0D]">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: SMOOTH_EASE }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0D0D0D]/15 pb-4 font-[family-name:var(--font-roboto-mono)] text-[11px] tracking-[0.2em] uppercase">
          <span className="text-[#DC4C3A] font-semibold">04 / SKILLS</span>
          <span className="text-[#0D0D0D]/60">FULL STACK &amp; ARCHITECTURE</span>
        </div>

        <h2 className="mt-8 font-sans text-4xl sm:text-5xl font-bold tracking-[-0.035em] text-[#0D0D0D]">
          Technical Arsenal
        </h2>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={group.index}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.28 + idx * 0.1,
              ease: SMOOTH_EASE,
            }}
            className="rounded-2xl border border-[#0D0D0D]/15 bg-[#E6E6E4]/85 p-6"
          >
            <div className="flex items-center justify-between border-b border-[#0D0D0D]/12 pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#DC4C3A] font-[family-name:var(--font-roboto-mono)] text-xs font-bold text-[#DCDCDC]">
                  {group.index}
                </span>
                <h3 className="font-sans text-lg font-bold text-[#0D0D0D]">
                  {group.title}
                </h3>
              </div>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.14em] uppercase text-[#0D0D0D]/55">
                {group.period}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="group/pill inline-flex items-center gap-2 rounded-lg border border-[#0D0D0D]/15 bg-[#DCDCDC] px-3 py-1.5 font-[family-name:var(--font-jetbrains-mono)] text-xs text-[#0D0D0D] hover:border-[#DC4C3A] hover:bg-[#DC4C3A] hover:text-[#DCDCDC] transition-colors"
                >
                  <SkillIcon
                    name={skill}
                    className="h-3.5 w-3.5 shrink-0 text-[#DC4C3A] group-hover/pill:text-[#DCDCDC] transition-colors"
                  />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ModalContactView() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = useCallback(() => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  }, []);

  return (
    <footer className="relative flex min-h-full w-full flex-col justify-center bg-[#0D0D0D] text-[#DCDCDC] pt-20 pb-12 px-5 sm:px-8 md:px-12 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-[#DC4C3A]"
      />

      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: SMOOTH_EASE }}
          className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCDCDC]/15 pb-4 font-[family-name:var(--font-roboto-mono)] text-[11px] tracking-[0.2em] uppercase"
        >
          <span className="text-[#DC4C3A] font-semibold">05 / CONTACT</span>
          <span className="text-[#DCDCDC]/55">OPEN FOR OPPORTUNITIES</span>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: SMOOTH_EASE }}
            className="lg:col-span-7"
          >
            <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.02] tracking-[-0.035em] text-[#DCDCDC]">
              Let&apos;s build something{" "}
              <span className="text-[#DC4C3A]">reliable</span> together.
            </h2>
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#DCDCDC]/65">
              Available for Full Stack &amp; Front-End roles, architecture
              consulting, and ambitious AI-powered web products.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#DC4C3A] px-6 py-3.5 font-[family-name:var(--font-jetbrains-mono)] text-xs font-medium tracking-[0.14em] uppercase text-[#DCDCDC] hover:bg-[#e55947] transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>{PORTFOLIO_PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-[#DCDCDC]/25 px-5 py-3.5 font-[family-name:var(--font-jetbrains-mono)] text-xs tracking-[0.14em] uppercase text-[#DCDCDC] hover:border-[#DC4C3A] hover:text-[#DC4C3A] transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-[#DC4C3A]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {SOCIAL_LINKS.map((link, idx) => (
              <motion.a
                key={link.id}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: 0.36 + idx * 0.06,
                  ease: SMOOTH_EASE,
                }}
                className="group flex items-center justify-between gap-2 rounded-xl border border-[#DCDCDC]/15 bg-[#DCDCDC]/[0.03] px-4 py-3 hover:border-[#DC4C3A] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[#DC4C3A] shrink-0">
                    {link.id === "github" && <Github className="h-4 w-4" />}
                    {link.id === "linkedin" && <Linkedin className="h-4 w-4" />}
                    {link.id === "email" && <Mail className="h-4 w-4" />}
                    {link.id === "phone" && <Phone className="h-4 w-4" />}
                    {(link.id === "website" || link.id === "company") && (
                      <ArrowUpRight className="h-4 w-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#DCDCDC]">
                      {link.label}
                    </p>
                    <p className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-[#DCDCDC]/50 truncate">
                      {link.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#DCDCDC]/40 group-hover:text-[#DC4C3A] shrink-0" />
              </motion.a>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.65 }}
          className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[#DCDCDC]/15 pt-6 font-[family-name:var(--font-roboto-mono)] text-[11px] uppercase tracking-[0.16em] text-[#DCDCDC]/50"
        >
          <span>
            © {PORTFOLIO_PROFILE.fullName} · {PORTFOLIO_PROFILE.timelineSpan}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#DC4C3A]" />
            <span>{PORTFOLIO_PROFILE.location}</span>
          </span>
        </motion.div>
      </div>
    </footer>
  );
}

export function MenuSectionPreview({
  sectionId,
  scroller,
  onSelectProject,
}: {
  sectionId: MenuSectionId;
  scroller: HTMLElement | null;
  onSelectProject?: (project: ProjectItem, sourceRect?: DOMRect) => void;
}) {
  switch (sectionId) {
    case "home":
      return <HeroSection inModal />;
    case "about":
      return <AboutBentoSection inModal />;
    case "experience":
      return <ExperienceCardStack inModal scroller={scroller} />;
    case "projects":
      return <ProjectsBentoGrid inModal onSelectProject={onSelectProject} />;
    case "skills":
      return <ModalSkillsView />;
    case "contact":
      return <ModalContactView />;
  }
}
