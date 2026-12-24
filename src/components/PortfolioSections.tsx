"use client";

import { useCallback, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  PORTFOLIO_PROFILE,
  SELECTED_PROJECTS,
  SKILL_GROUPS,
  SOCIAL_LINKS,
} from "@/data/portfolio";

export function PortfolioSections() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = useCallback(() => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  }, []);

  return (
    <div className="relative z-10 w-full bg-[#DCDCDC] text-[#0D0D0D]">
      {/* SECTION 03: SELECTED PROJECTS & GITHUB */}
      <section
        id="projects"
        data-nav-section="projects"
        className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12 py-20 sm:py-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0D0D0D]/15 pb-4 font-[family-name:var(--font-roboto-mono)] text-[11px] tracking-[0.2em] uppercase">
          <span className="text-[#DC4C3A] font-semibold">03 / PROJECTS</span>
          <span className="text-[#0D0D0D]/60">
            {PORTFOLIO_PROFILE.githubStats.publicRepos} PUBLIC REPOS ON GITHUB
          </span>
        </div>

        <div className="mt-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-sans text-4xl sm:text-5xl font-bold tracking-[-0.035em] text-[#0D0D0D]">
            Selected Works
          </h2>
          <a
            href="https://github.com/rajanisar288"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-[0.14em] text-[#DC4C3A] hover:underline"
          >
            <Github className="h-4 w-4" />
            <span>github.com/rajanisar288</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SELECTED_PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#0D0D0D]/15 bg-[#E6E6E4]/85 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#DC4C3A]"
            >
              <div>
                <div className="flex items-center justify-between font-[family-name:var(--font-roboto-mono)] text-[10px] tracking-[0.18em] uppercase">
                  <span className="text-[#DC4C3A] font-semibold">
                    0{idx + 1} · {project.year}
                  </span>
                  <span className="text-[#0D0D0D]/55">{project.language}</span>
                </div>

                <h3 className="mt-3 font-sans text-2xl font-bold tracking-[-0.02em] text-[#0D0D0D] group-hover:text-[#DC4C3A] transition-colors">
                  {project.title}
                </h3>

                <p className="mt-1 font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#0D0D0D]/55">
                  {project.category}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#0D0D0D]/80">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#0D0D0D]/12 pt-4">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-[#0D0D0D]/[0.07] px-2 py-0.5 font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-[#0D0D0D]/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-[family-name:var(--font-roboto-mono)] text-[11px] font-medium uppercase tracking-[0.12em] text-[#0D0D0D] hover:text-[#DC4C3A] transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Source</span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#DC4C3A] px-3 py-1 font-[family-name:var(--font-roboto-mono)] text-[10px] font-medium uppercase tracking-[0.14em] text-[#DCDCDC] hover:bg-[#0D0D0D] transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}

          {/* Full GitHub Archive Card */}
          <a
            href="https://github.com/rajanisar288"
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between rounded-2xl bg-[#DC4C3A] p-6 text-[#DCDCDC] transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between font-[family-name:var(--font-roboto-mono)] text-[10px] tracking-[0.2em] uppercase text-[#DCDCDC]/80">
              <span>ARCHIVE</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>

            <div className="my-8">
              <p className="font-sans text-4xl font-bold tracking-tight text-[#DCDCDC]">
                48+
              </p>
              <p className="mt-1 font-sans text-xl font-semibold text-[#DCDCDC]">
                Public Repositories
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#DCDCDC]/85">
                Explore experiments, backend APIs, Angular &amp; Next.js architectures directly on GitHub.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.14em] text-[#DCDCDC]">
              <Github className="h-4 w-4" />
              <span>@rajanisar288</span>
            </span>
          </a>
        </div>
      </section>

      {/* SECTION 04: SKILLS & TECHNICAL ARSENAL */}
      <section
        id="skills"
        data-nav-section="skills"
        className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12 py-20 sm:py-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0D0D0D]/15 pb-4 font-[family-name:var(--font-roboto-mono)] text-[11px] tracking-[0.2em] uppercase">
          <span className="text-[#DC4C3A] font-semibold">04 / SKILLS</span>
          <span className="text-[#0D0D0D]/60">FULL STACK &amp; ARCHITECTURE</span>
        </div>

        <h2 className="mt-8 font-sans text-4xl sm:text-5xl font-bold tracking-[-0.035em] text-[#0D0D0D]">
          Technical Arsenal
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.index}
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
                    className="rounded-lg border border-[#0D0D0D]/15 bg-[#DCDCDC] px-3 py-1.5 font-[family-name:var(--font-jetbrains-mono)] text-xs text-[#0D0D0D] hover:border-[#DC4C3A] hover:bg-[#DC4C3A] hover:text-[#DCDCDC] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 05: CONTACT & FOOTER */}
      <footer
        id="contact"
        data-nav-section="contact"
        className="relative mt-12 bg-[#0D0D0D] text-[#DCDCDC] pt-20 pb-12 px-5 sm:px-8 md:px-12 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-[#DC4C3A]"
        />

        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCDCDC]/15 pb-4 font-[family-name:var(--font-roboto-mono)] text-[11px] tracking-[0.2em] uppercase">
            <span className="text-[#DC4C3A] font-semibold">05 / CONTACT</span>
            <span className="text-[#DCDCDC]/55">OPEN FOR OPPORTUNITIES</span>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.02] tracking-[-0.035em] text-[#DCDCDC]">
                Let&apos;s build something{" "}
                <span className="text-[#DC4C3A]">reliable</span> together.
              </h2>
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#DCDCDC]/65">
                Available for Full Stack &amp; Front-End roles, architecture consulting, and ambitious AI-powered web products.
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
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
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
                </a>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[#DCDCDC]/15 pt-6 font-[family-name:var(--font-roboto-mono)] text-[11px] uppercase tracking-[0.16em] text-[#DCDCDC]/50">
            <span>
              © {PORTFOLIO_PROFILE.fullName} · {PORTFOLIO_PROFILE.timelineSpan}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#DC4C3A]" />
              <span>{PORTFOLIO_PROFILE.location}</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
