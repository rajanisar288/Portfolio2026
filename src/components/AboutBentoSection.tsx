"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Layers, ListChecks } from "lucide-react";
import { AboutHeadingSvg } from "./AboutHeadingSvg";
import { SkillIcon } from "./SkillIcon";

interface AboutBentoSectionProps {
  onExplore?: (id: string) => void;
  inModal?: boolean;
}

type CategoryId = "frontend" | "backend" | "database" | "devops" | "ai";
type FrontendTab = "all" | "web" | "mobile";

interface SkillBadgeItem {
  name: string;
  platform?: "web" | "mobile";
}

interface PointItem {
  text: string;
  platform?: "web" | "mobile";
}

interface CategoryProfile {
  id: CategoryId;
  label: string;
  heading: string;
  description: string;
  points: PointItem[];
  skills: SkillBadgeItem[];
}

const CATEGORIES: CategoryProfile[] = [
  {
    id: "frontend",
    label: "Frontend",
    heading: "Frontend Engineering",
    description:
      "Building responsive, high-FPS web & cross-platform mobile interfaces from Angular (v8–v22) and Next.js to 3D WebGL experiences.",
    points: [
      {
        platform: "web",
        text: "3+ years architecting scalable Angular (v8–v22), React.js & Next.js web applications with clean modular structures",
      },
      {
        platform: "web",
        text: "Built enterprise dashboards & high-density data grids with Angular Material, DevExtreme, PrimeNG, Tailwind CSS & Bootstrap",
      },
      {
        platform: "web",
        text: "Crafted cinematic scroll & 3D interactive web visuals using Lenis Smooth Scroll, GSAP, Three.js & React Three Fiber (Fiber.js)",
      },
      {
        platform: "web",
        text: "Integrated multi-layer Mapbox geospatial maps, interactive canvas editors, and real-time reactive streams",
      },
      {
        platform: "mobile",
        text: "Developed responsive cross-platform mobile applications with Ionic and React Native sharing clean TypeScript logic",
      },
      {
        platform: "mobile",
        text: "Optimized touch gestures, offline-resilient UI states, and native-feeling navigation flows for iOS and Android",
      },
    ],
    skills: [
      { name: "Angular (v8–v22)", platform: "web" },
      { name: "React.js", platform: "web" },
      { name: "Next.js", platform: "web" },
      { name: "Tailwind CSS", platform: "web" },
      { name: "Bootstrap", platform: "web" },
      { name: "Angular Material", platform: "web" },
      { name: "DevExtreme", platform: "web" },
      { name: "PrimeNG", platform: "web" },
      { name: "Lenis", platform: "web" },
      { name: "GSAP", platform: "web" },
      { name: "Fiber.js", platform: "web" },
      { name: "Three.js", platform: "web" },
      { name: "Mapbox", platform: "web" },
      { name: "Ionic", platform: "mobile" },
      { name: "React Native", platform: "mobile" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    heading: "Backend & Distributed Systems",
    description:
      "Designing resilient APIs, event-driven message pipelines, and multi-core Node.js services built to scale cleanly without 2 AM firefighting.",
    points: [
      {
        text: "Architected modular RESTful APIs and real-time backend services using Node.js, NestJS, Express.js, and Sails.js",
      },
      {
        text: "Implemented event-driven messaging and asynchronous streaming pipelines with Apache Kafka for decoupled services",
      },
      {
        text: "Scaled Node.js throughput across multi-core servers using Node.js Cluster workers and clean process management",
      },
      {
        text: "Engineered secure authentication, Stripe payment webhooks, and low-latency WebSocket real-time synchronization",
      },
      {
        text: "Enforced strict validation, clean service layering, and reliable error recovery for production workloads",
      },
    ],
    skills: [
      { name: "Node.js" },
      { name: "NestJS" },
      { name: "Express.js" },
      { name: "Sails.js" },
      { name: "Apache Kafka" },
      { name: "Node.js Cluster" },
      { name: "RESTful APIs" },
      { name: "WebSockets" },
    ],
  },
  {
    id: "database",
    label: "Database",
    heading: "Database & Caching Layer",
    description:
      "Structuring fast, reliable data storage and in-memory caching layers tuned for high-read real-time applications.",
    points: [
      {
        text: "Designed flexible document schemas, aggregation pipelines, and indexed collections in MongoDB for production scale",
      },
      {
        text: "Implemented Redis caching, session storage, and pub/sub state synchronization to slash API response latency",
      },
      {
        text: "Optimized query performance, pagination patterns, and data consistency across high-traffic dashboards",
      },
      {
        text: "Paired clean ODM/ORM patterns (Prisma & Mongoose) with strict TypeScript data contracts",
      },
    ],
    skills: [
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "Indexing & Aggregations" },
      { name: "In-Memory Caching" },
      { name: "Prisma ORM" },
    ],
  },
  {
    id: "devops",
    label: "DevOps",
    heading: "DevOps & Cloud Infrastructure",
    description:
      "Automating CI/CD pipelines, containerized deployments, reverse proxying, and load-balanced cloud servers on AWS.",
    points: [
      {
        text: "Automated build, test, and zero-downtime deployment workflows using GitHub Actions CI/CD pipelines",
      },
      {
        text: "Provisioned and managed cloud infrastructure on AWS EC2 compute instances and AWS S3 object storage",
      },
      {
        text: "Configured Nginx reverse proxies, SSL termination, and Load Balancers to distribute traffic cleanly across instances",
      },
      {
        text: "Containerized full-stack applications with Docker and orchestrated resilient Node.js processes using PM2",
      },
      {
        text: "Focused on predictable deployments, uptime monitoring, and reproducible production environments",
      },
    ],
    skills: [
      { name: "GitHub Actions" },
      { name: "AWS EC2" },
      { name: "AWS S3" },
      { name: "Nginx" },
      { name: "PM2" },
      { name: "Load Balancer" },
      { name: "Docker" },
    ],
  },
  {
    id: "ai",
    label: "AI & Others",
    heading: "AI Agents, NLP & Automation",
    description:
      "Shipping applied AI features in real products — from voice-controlled shopping carts to RAG retrieval pipelines and automated workflows.",
    points: [
      {
        text: "Implemented end-to-end AI Agents and NLP pipelines enabling hands-free voice commands to automatically add orders directly into the shopping cart",
      },
      {
        text: "Built Retrieval-Augmented Generation (RAG) systems connecting structured knowledge bases with context-aware LLM responses",
      },
      {
        text: "Engineered intelligent multi-step automation workflows and webhook integrations using n8n",
      },
      {
        text: "Integrated open-source models and inference pipelines via Hugging Face for specialized NLP and classification tasks",
      },
      {
        text: "Delivered code generation libraries and intelligent developer tools bridging modern web UIs with AI backends",
      },
    ],
    skills: [
      { name: "AI Agents" },
      { name: "NLP" },
      { name: "Voice-to-Cart Control" },
      { name: "RAG Systems" },
      { name: "n8n Automation" },
      { name: "Hugging Face" },
      { name: "Code Generation" },
    ],
  },
];

const FRONTEND_TABS: { id: FrontendTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
];

export function AboutBentoSection({
  onExplore,
  inModal = false,
}: AboutBentoSectionProps) {
  void onExplore;

  const [activeCategory, setActiveCategory] = useState<CategoryId>("frontend");
  const [frontendTab, setFrontendTab] = useState<FrontendTab>("all");
  const [viewMode, setViewMode] = useState<"points" | "skills">("points");

  const current =
    CATEGORIES.find((cat) => cat.id === activeCategory) ?? CATEGORIES[0];

  const isFrontend = current.id === "frontend";
  const isSkillsMode = viewMode === "skills";

  const visiblePoints = isFrontend
    ? current.points.filter(
        (p) => frontendTab === "all" || p.platform === frontendTab
      )
    : current.points;

  const visibleSkills = isFrontend
    ? current.skills.filter(
        (s) => frontendTab === "all" || s.platform === frontendTab
      )
    : current.skills;

  const handleCategoryChange = (id: CategoryId) => {
    setActiveCategory(id);
    if (id !== "frontend") {
      setFrontendTab("all");
    }
  };

  return (
    <section
      id={inModal ? undefined : "about"}
      aria-label="About Nisar Ahmed"
      className={`relative z-10 w-full bg-[#DCDCDC] text-[#0D0D0D] ${
        inModal
          ? "py-8 sm:py-10 px-4 sm:px-6 md:px-8"
          : "py-20 sm:py-28 px-4 sm:px-8 md:px-12"
      }`}
    >
      {/* Scroll-Animated Brush-Script ABOUT ME Heading */}
      <motion.div
        initial={inModal ? { opacity: 0, y: 20 } : false}
        animate={inModal ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mb-8 sm:mb-10 w-full max-w-6xl"
      >
        <AboutHeadingSvg autoPlay={inModal} />
      </motion.div>

      {/* Wide Dual-Panel Card Container */}
      <motion.div
        initial={inModal ? { opacity: 0, y: 36, scale: 0.985 } : false}
        animate={inModal ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={{ duration: 0.56, delay: inModal ? 0.38 : 0, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto w-full max-w-[1320px]"
      >
        <div className="rounded-[38px] bg-[#E8E8E8] p-3.5 sm:p-5 border-[8px] sm:border-[12px] border-[#F6F6F6] shadow-[0_28px_70px_rgba(13,13,13,0.10)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch min-h-[500px] sm:min-h-[540px]">
            {/* ============================================================
                LEFT PANEL: Two-Tone Heading + Category Pills Only
               ============================================================ */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-[24px] bg-[#E8E8E8] border border-[#0D0D0D]/8 p-8 sm:p-11 md:p-12">
              <div>
                <h2 className="font-sans text-[26px] sm:text-[32px] md:text-[34px] font-medium leading-[1.18] tracking-[-0.03em]">
                  <span className="block text-[#9A9A9A]">
                    Shaped by Clean Code,
                  </span>
                  <span className="block text-[#141414]">
                    Driven by Architecture
                  </span>
                </h2>

                <p className="mt-5 max-w-sm font-sans text-sm sm:text-[15px] leading-[1.6] text-[#6E6E6E]">
                  3+ years engineering responsive, scalable web &amp; mobile
                  applications. Choose a domain to inspect highlights or toggle
                  skills.
                </p>

                {/* Clean Domain Category Badges */}
                <div className="mt-9 flex flex-wrap gap-2.5 sm:gap-3">
                  {CATEGORIES.map((cat) => {
                    const isSelected = cat.id === current.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleCategoryChange(cat.id)}
                        className={`rounded-full px-5 py-2.5 font-sans text-xs sm:text-[14px] font-medium transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-[#141414] text-[#F5F5F5] shadow-[0_6px_16px_rgba(13,13,13,0.22)] ring-2 ring-[#DC4C3A]/60"
                            : "bg-[#F7F7F7] text-[#333333] border border-[#0D0D0D]/8 shadow-[0_2px_6px_rgba(13,13,13,0.06),inset_0_1px_0_rgba(255,255,255,0.95)] hover:bg-white hover:text-[#0D0D0D]"
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ============================================================
                RIGHT PANEL: Smooth BG Switch (#0D0D0D Points <-> #DC4C3A Skills)
                + Top-Right Toggle Button + Frontend Tabs + Hidden Scroll Points
               ============================================================ */}
            <motion.div
              animate={{
                backgroundColor: isSkillsMode ? "#DC4C3A" : "#121212",
              }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 relative flex flex-col justify-between overflow-hidden rounded-[24px] p-8 sm:p-11 md:p-12 shadow-[0_22px_54px_rgba(13,13,13,0.30)]"
            >
              {/* Subtle top sheen only in dark mode */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                  isSkillsMode ? "opacity-0" : "opacity-100"
                }`}
                style={{
                  background:
                    "linear-gradient(155deg, rgba(255,255,255,0.07) 0%, transparent 45%, rgba(0,0,0,0.35) 100%)",
                }}
              />

              {/* Top Row: Heading (Left) + Theme Orange/Black Toggle Button (Top-Right Corner) */}
              <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${current.id}-head`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3
                        className={`font-sans text-2xl sm:text-[32px] font-semibold tracking-[-0.025em] leading-tight transition-colors duration-300 ${
                          isSkillsMode ? "text-[#0D0D0D]" : "text-[#F2F2F2]"
                        }`}
                      >
                        {current.heading}
                      </h3>
                      <p
                        className={`mt-2.5 max-w-lg font-sans text-sm sm:text-[15px] leading-[1.6] transition-colors duration-300 ${
                          isSkillsMode ? "text-[#0D0D0D]/80" : "text-[#9E9E9E]"
                        }`}
                      >
                        {current.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Top-Right Corner Toggle Button: Show Skills (#DC4C3A) <-> Show Points (#0D0D0D) */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() =>
                    setViewMode((prev) =>
                      prev === "points" ? "skills" : "points"
                    )
                  }
                  className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold tracking-[0.12em] uppercase shadow-lg transition-colors duration-300 cursor-pointer ${
                    isSkillsMode
                      ? "bg-[#0D0D0D] text-[#DCDCDC] hover:bg-[#1E1E1E]"
                      : "bg-[#DC4C3A] text-[#DCDCDC] hover:bg-[#e55947]"
                  }`}
                >
                  {isSkillsMode ? (
                    <>
                      <ListChecks className="h-3.5 w-3.5 text-[#DC4C3A]" />
                      <span>Show Points</span>
                    </>
                  ) : (
                    <>
                      <Layers className="h-3.5 w-3.5" />
                      <span>Show Skills</span>
                    </>
                  )}
                </motion.button>
              </div>

              {/* Frontend Sub-Tabs: All | Web | Mobile (shown whenever Frontend is selected) */}
              <AnimatePresence initial={false}>
                {isFrontend && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                    className="relative z-10 mt-6 overflow-hidden"
                  >
                    <div
                      className={`inline-flex items-center gap-1 rounded-full p-1 border transition-colors duration-300 ${
                        isSkillsMode
                          ? "bg-[#0D0D0D]/14 border-[#0D0D0D]/18"
                          : "bg-[#DCDCDC]/[0.07] border-[#DCDCDC]/12"
                      }`}
                    >
                      {FRONTEND_TABS.map((tab) => {
                        const activeTab = frontendTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setFrontendTab(tab.id)}
                            className={`relative rounded-full px-4 py-1.5 font-[family-name:var(--font-roboto-mono)] text-[11px] font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                              activeTab
                                ? isSkillsMode
                                  ? "text-[#DCDCDC]"
                                  : "text-[#0D0D0D]"
                                : isSkillsMode
                                ? "text-[#0D0D0D]/80 hover:text-[#0D0D0D]"
                                : "text-[#DCDCDC]/65 hover:text-[#DCDCDC]"
                            }`}
                          >
                            {activeTab && (
                              <motion.span
                                layoutId="frontend-subtab-pill"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 30,
                                }}
                                className={`absolute inset-0 rounded-full ${
                                  isSkillsMode ? "bg-[#0D0D0D]" : "bg-[#DCDCDC]"
                                }`}
                              />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Animated Content Area: Points List (Hidden Scroll) <-> Skills Badges */}
              <div
                className={`relative z-10 mt-6 flex-1 border-t pt-6 transition-colors duration-300 ${
                  isSkillsMode ? "border-[#0D0D0D]/20" : "border-[#DCDCDC]/12"
                }`}
              >
                <AnimatePresence mode="wait">
                  {viewMode === "points" ? (
                    <motion.ul
                      key={`points-${current.id}-${frontendTab}`}
                      data-lenis-prevent
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="max-h-[260px] sm:max-h-[285px] overflow-y-auto no-scrollbar space-y-3.5 pr-1"
                    >
                      {visiblePoints.map((pt, idx) => (
                        <motion.li
                          key={`${current.id}-pt-${idx}`}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.25,
                            delay: idx * 0.045,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="flex items-start gap-3 font-sans text-sm sm:text-[15px] leading-relaxed text-[#DCDCDC]/85"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#DC4C3A] shrink-0" />
                          <span>{pt.text}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  ) : (
                    <motion.div
                      key={`skills-${current.id}-${frontendTab}`}
                      data-lenis-prevent
                      initial={{ opacity: 0, scale: 0.96, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, y: -12 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="max-h-[260px] sm:max-h-[285px] overflow-y-auto no-scrollbar flex flex-wrap content-start gap-2.5 sm:gap-3"
                    >
                      {visibleSkills.map((skill, idx) => (
                        <motion.span
                          key={skill.name}
                          initial={{ opacity: 0, scale: 0.84, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 260,
                            damping: 20,
                            delay: idx * 0.03,
                          }}
                          className="inline-flex items-center gap-2.5 rounded-full bg-[#0D0D0D] pl-3.5 pr-4 sm:pl-4 sm:pr-5 py-2 font-[family-name:var(--font-jetbrains-mono)] text-xs sm:text-[13px] font-medium text-[#DCDCDC] shadow-[0_6px_18px_rgba(13,13,13,0.22)] border border-[#0D0D0D]"
                        >
                          <SkillIcon
                            name={skill.name}
                            className="h-4 w-4 shrink-0 text-[#DC4C3A]"
                          />
                          <span>{skill.name}</span>
                        </motion.span>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
