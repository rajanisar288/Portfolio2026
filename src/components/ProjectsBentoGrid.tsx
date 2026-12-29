"use client";

import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, Lock, X } from "lucide-react";
import { SELECTED_PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ProjectsHeadingSvg } from "./ProjectsHeadingSvg";
import { SkillIcon, getSkillBadgeTheme } from "./SkillIcon";

type ProjectTab = "all" | "web" | "mobile";

/**
 * Interactive animated SVG icon for each project filter tab.
 * Plays a distinct spring micro-animation on every click & hover.
 */
function AnimatedTabIcon({
  tab,
  active,
  pulseKey,
}: {
  tab: ProjectTab;
  active: boolean;
  pulseKey: number;
}) {
  if (tab === "all") {
    return (
      <motion.svg
        key={`all-${pulseKey}`}
        viewBox="0 0 24 24"
        fill="none"
        className="h-4 w-4 shrink-0"
        initial={active ? { rotate: -90, scale: 0.72 } : false}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 380, damping: 18 }}
        aria-hidden="true"
      >
        <motion.rect
          x="3.5"
          y="3.5"
          width="7"
          height="7"
          rx="1.8"
          stroke="currentColor"
          strokeWidth="1.9"
          fill={active ? "currentColor" : "none"}
          fillOpacity={active ? 0.25 : 0}
          initial={active ? { scale: 0.5 } : false}
          animate={{ scale: 1 }}
          transition={{ delay: 0.02, type: "spring", stiffness: 420, damping: 18 }}
        />
        <motion.rect
          x="13.5"
          y="3.5"
          width="7"
          height="7"
          rx="1.8"
          stroke="currentColor"
          strokeWidth="1.9"
          initial={active ? { scale: 0.5 } : false}
          animate={{ scale: 1 }}
          transition={{ delay: 0.06, type: "spring", stiffness: 420, damping: 18 }}
        />
        <motion.rect
          x="3.5"
          y="13.5"
          width="7"
          height="7"
          rx="1.8"
          stroke="currentColor"
          strokeWidth="1.9"
          initial={active ? { scale: 0.5 } : false}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 420, damping: 18 }}
        />
        <motion.rect
          x="13.5"
          y="13.5"
          width="7"
          height="7"
          rx="1.8"
          stroke="currentColor"
          strokeWidth="1.9"
          fill={active ? "currentColor" : "none"}
          fillOpacity={active ? 0.25 : 0}
          initial={active ? { scale: 0.5 } : false}
          animate={{ scale: 1 }}
          transition={{ delay: 0.14, type: "spring", stiffness: 420, damping: 18 }}
        />
      </motion.svg>
    );
  }

  if (tab === "web") {
    return (
      <motion.svg
        key={`web-${pulseKey}`}
        viewBox="0 0 24 24"
        fill="none"
        className="h-4 w-4 shrink-0"
        initial={active ? { scale: 0.72, y: 3 } : false}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 16 }}
        aria-hidden="true"
      >
        <rect
          x="2.8"
          y="4.2"
          width="18.4"
          height="13.2"
          rx="2.4"
          stroke="currentColor"
          strokeWidth="1.85"
          fill={active ? "currentColor" : "none"}
          fillOpacity={active ? 0.14 : 0}
        />
        <path
          d="M2.8 8.2H21.2"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <motion.path
          d="M9.5 11.4L7.7 13L9.5 14.6M14.5 11.4L16.3 13L14.5 14.6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={active ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
        <path
          d="M8.5 20.2H15.5M12 17.4V20.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </motion.svg>
    );
  }

  // Mobile phone with playful spring ring / tilt on click
  return (
    <motion.svg
      key={`mobile-${pulseKey}`}
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4 shrink-0"
      initial={active ? { rotate: -18, scale: 0.75 } : false}
      animate={active ? { rotate: [0, -14, 12, -6, 0], scale: 1 } : { rotate: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <rect
        x="6.2"
        y="2.6"
        width="11.6"
        height="18.8"
        rx="2.6"
        stroke="currentColor"
        strokeWidth="1.85"
        fill={active ? "currentColor" : "none"}
        fillOpacity={active ? 0.16 : 0}
      />
      <path
        d="M10.2 5.4H13.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <motion.circle
        cx="12"
        cy="18.2"
        r="1.05"
        fill="currentColor"
        initial={active ? { scale: 0 } : false}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 500, damping: 16 }}
      />
    </motion.svg>
  );
}

interface InteractiveProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem, sourceRect?: DOMRect) => void;
}

function InteractiveProjectCard({
  project,
  index,
  onSelect,
}: InteractiveProjectCardProps) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [hoveringSkill, setHoveringSkill] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const rawCursorX = useMotionValue(0);
  const rawCursorY = useMotionValue(0);
  const cursorX = useSpring(rawCursorX, { stiffness: 460, damping: 34, mass: 0.35 });
  const cursorY = useSpring(rawCursorY, { stiffness: 460, damping: 34, mass: 0.35 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    rawCursorX.set(px);
    rawCursorY.set(py);

    const nx = (px / Math.max(rect.width, 1) - 0.5) * 2;
    const ny = (py / Math.max(rect.height, 1) - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const handleEnter = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    rawCursorX.jump(px);
    rawCursorY.jump(py);
    cursorX.jump(px);
    cursorY.jump(py);
    setHovered(true);
  };

  const handleLeave = () => {
    setHovered(false);
    setPressed(false);
    setHoveringSkill(false);
    setPointer({ x: 0, y: 0 });
  };

  const showCursorPill = hovered && !hoveringSkill;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{
        opacity: 1,
        scale: hovered ? 1.035 : 1,
        y: hovered ? -8 : 0,
        backgroundColor: hovered ? "#DC4C3A" : "#E9E9E7",
      }}
      exit={{ opacity: 0, y: 16, scale: 0.95 }}
      transition={{
        layout: { type: "spring", stiffness: 280, damping: 28 },
        opacity: { duration: 0.24 },
        scale: { type: "spring", stiffness: 260, damping: 22 },
        y: { type: "spring", stiffness: 260, damping: 22 },
        backgroundColor: { duration: 0.24 },
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onMouseMove={handleMouseMove}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onClick={(e) => onSelect(project, e.currentTarget.getBoundingClientRect())}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project, e.currentTarget.getBoundingClientRect());
        }
      }}
      className={`group relative flex min-h-[360px] sm:min-h-[380px] flex-col justify-between overflow-hidden rounded-[26px] border border-[#0D0D0D]/10 p-7 sm:p-8 shadow-[0_14px_38px_rgba(13,13,13,0.08)] hover:shadow-[0_28px_64px_rgba(220,76,58,0.34)] will-change-transform select-none ${
        showCursorPill ? "sm:cursor-none cursor-pointer" : "cursor-pointer"
      }`}
    >
      {/* MAGNETIC MOUSE-ATTACHED "VIEW DETAIL" CURSOR PILL */}
      <motion.div
        aria-hidden="true"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          opacity: showCursorPill ? 1 : 0,
          scale: showCursorPill ? (pressed ? 0.9 : 1) : 0.65,
        }}
        transition={{
          opacity: { duration: 0.16 },
          scale: { type: "spring", stiffness: 420, damping: 26 },
        }}
        className="pointer-events-none hidden sm:flex absolute left-0 top-0 z-40 -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-[#0D0D0D] px-4 py-2 text-[#DCDCDC] border border-[#DCDCDC]/18 shadow-[0_14px_36px_rgba(13,13,13,0.45)] whitespace-nowrap will-change-transform"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#DC4C3A]" />
        <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold tracking-[0.12em] uppercase">
          View Detail
        </span>
        <ArrowUpRight className="h-3.5 w-3.5 text-[#DC4C3A]" />
      </motion.div>

      {/* GIANT EXPERIENCE-STYLE OUTLINED BACKGROUND NUMERAL IN BOTTOM-RIGHT CORNER WITH LIVE 3D MOUSE PARALLAX */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-7 right-0 z-0 h-[245px] w-[205px]"
        style={{ perspective: "900px" }}
      >
        <motion.div
          animate={{
            x: hovered ? pointer.x * 16 : 0,
            y: hovered ? pointer.y * 12 - 4 : 0,
            rotateY: hovered ? pointer.x * 16 : 0,
            rotateX: hovered ? -pointer.y * 14 : 0,
            scale: hovered ? 1.08 : 1,
          }}
          transition={{ type: "spring", stiffness: 190, damping: 18 }}
          className="h-full w-full will-change-transform"
        >
          <svg
            viewBox="0 0 220 260"
            fill="none"
            className="h-full w-full overflow-visible"
          >
            <defs>
              <pattern
                id={`proj-num-tex-${project.id}`}
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
              >
                <rect width="8" height="8" fill="transparent" />
                <circle
                  cx="2"
                  cy="2"
                  r="0.65"
                  fill="#0D0D0D"
                  fillOpacity={hovered ? "0.14" : "0.06"}
                />
              </pattern>
            </defs>
            <text
              x="56%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="central"
              fill={`url(#proj-num-tex-${project.id})`}
              stroke={hovered ? "#0D0D0D" : "#525250"}
              strokeOpacity={hovered ? 0.45 : 0.34}
              strokeWidth="2.4"
              strokeLinejoin="round"
              fontFamily="var(--font-inter), Inter, sans-serif"
              fontWeight="900"
              fontSize="245"
              letterSpacing="-10"
            >
              {index + 1}
            </text>
          </svg>
        </motion.div>
      </div>

      {/* Left Content Stack (Index, Title, Concise Description) */}
      <div className="relative z-20 max-w-[82%]">
        <span className="font-[family-name:var(--font-roboto-mono)] text-xs font-bold tracking-[0.08em] text-[#0D0D0D]">
          0{index + 1}
        </span>

        <h3 className="mt-2.5 font-sans text-xl sm:text-[23px] font-semibold leading-[1.18] tracking-[-0.03em] text-[#0D0D0D]">
          {project.title}
        </h3>

        <p
          className={`mt-2.5 font-sans text-xs sm:text-[13px] leading-[1.55] line-clamp-2 transition-colors duration-300 ${
            hovered ? "text-[#0D0D0D]/80" : "text-[#0D0D0D]/55"
          }`}
        >
          {project.description}
        </p>
      </div>

      {/* Footer: Date + Overlapping Skill Icon Avatar Stack (+N) + Expanding "View Detail →" Button Below */}
      <div className="relative z-20 mt-6 flex flex-col items-start">
        <p
          className={`mb-2.5 font-sans text-xs font-medium tracking-[0.01em] transition-colors duration-300 ${
            hovered ? "text-[#0D0D0D]/75" : "text-[#0D0D0D]/48"
          }`}
        >
          {project.year}
        </p>

        <div
          onMouseEnter={() => setHoveringSkill(true)}
          onMouseLeave={() => setHoveringSkill(false)}
          className="flex items-center -space-x-2.5"
        >
          {project.stack.slice(0, 4).map((tech, skillIdx) => {
            const theme = getSkillBadgeTheme(tech);
            return (
              <div
                key={tech}
                title={tech}
                style={{
                  backgroundColor: theme.bg,
                  color: theme.fg,
                  borderColor: hovered ? "#DC4C3A" : "#E9E9E7",
                  zIndex: 10 + skillIdx,
                }}
                className="group/icon relative flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] shadow-[0_4px_12px_rgba(13,13,13,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:z-30"
              >
                <SkillIcon name={tech} className="h-[18px] w-[18px] shrink-0" />
                <span
                  className={`pointer-events-none absolute -top-8 whitespace-nowrap rounded-md bg-[#0D0D0D] px-2 py-0.5 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-medium text-[#DCDCDC] opacity-0 shadow-lg transition-opacity duration-200 group-hover/icon:opacity-100 ${
                    skillIdx === 0 ? "left-0" : "left-1/2 -translate-x-1/2"
                  }`}
                >
                  {tech}
                </span>
              </div>
            );
          })}

          {project.stack.length > 4 && (
            <div
              title={project.stack.slice(4).join(", ")}
              style={{
                borderColor: hovered ? "#DC4C3A" : "#E9E9E7",
                zIndex: 15,
              }}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] font-sans text-xs font-semibold shadow-[0_4px_12px_rgba(13,13,13,0.1)] transition-colors duration-300 ${
                hovered
                  ? "bg-[#0D0D0D] text-[#DCDCDC]"
                  : "bg-[#DCDCDC] text-[#0D0D0D]/80"
              }`}
            >
              +{project.stack.length - 4}
            </div>
          )}
        </div>

        {/* Arrow Button Below Skills: Expands into "View Detail →" Pill on Hover */}
        <motion.div
          aria-hidden="true"
          animate={{
            paddingLeft: hovered ? 18 : 0,
            paddingRight: hovered ? 16 : 0,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          className="mt-4 inline-flex h-10 items-center overflow-hidden rounded-full bg-[#0D0D0D] shadow-md"
        >
          <motion.span
            initial={false}
            animate={{
              width: hovered ? "auto" : 0,
              opacity: hovered ? 1 : 0,
              marginRight: hovered ? 10 : 0,
              x: hovered ? 0 : -8,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="overflow-hidden whitespace-nowrap font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold tracking-[0.12em] uppercase text-[#DCDCDC]"
          >
            View Detail
          </motion.span>

          <motion.span
            animate={{
              width: hovered ? 18 : 40,
              x: hovered ? 2 : 0,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className={`inline-flex h-10 shrink-0 items-center justify-center transition-colors duration-300 ${
              hovered ? "text-[#DC4C3A]" : "text-[#DCDCDC]"
            }`}
          >
            <ArrowRight className="h-4 w-4" />
          </motion.span>
        </motion.div>
      </div>
    </motion.article>
  );
}

const PROJECT_TABS: { id: ProjectTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
];

export function ProjectsBentoGrid({
  inModal = false,
  onSelectProject,
}: {
  inModal?: boolean;
  onSelectProject?: (project: ProjectItem, sourceRect?: DOMRect) => void;
}) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeTab, setActiveTab] = useState<ProjectTab>("all");
  const [tabPulse, setTabPulse] = useState<Record<ProjectTab, number>>({
    all: 0,
    web: 0,
    mobile: 0,
  });

  const handleCardSelect = (project: ProjectItem, sourceRect?: DOMRect) => {
    if (onSelectProject) {
      onSelectProject(project, sourceRect);
    } else {
      setSelectedProject(project);
    }
  };

  const filteredProjects =
    activeTab === "all"
      ? SELECTED_PROJECTS
      : SELECTED_PROJECTS.filter((p) => p.platform === activeTab);

  const getTabCount = (tab: ProjectTab) =>
    tab === "all"
      ? SELECTED_PROJECTS.length
      : SELECTED_PROJECTS.filter((p) => p.platform === tab).length;

  const handleTabClick = (tab: ProjectTab) => {
    setActiveTab(tab);
    setTabPulse((prev) => ({ ...prev, [tab]: prev[tab] + 1 }));
  };

  return (
    <section
      id={inModal ? undefined : "projects"}
      data-nav-section={inModal ? undefined : "projects"}
      aria-label="Confidential Projects and Features Built"
      className={`relative z-10 w-full bg-[#DCDCDC] text-[#0D0D0D] overflow-hidden ${
        inModal
          ? "py-8 sm:py-10 px-4 sm:px-6 md:px-8"
          : "py-20 sm:py-28 px-4 sm:px-8 md:px-12"
      }`}
    >
      {/* Matching Scroll-Animated Brush-Script PROJECTS Heading */}
      <motion.div
        initial={inModal ? { opacity: 0, y: 20 } : false}
        animate={inModal ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mb-8 sm:mb-10 w-full max-w-6xl"
      >
        <ProjectsHeadingSvg autoPlay={inModal} />
      </motion.div>

      <div className="mx-auto w-full max-w-[1360px]">
        {/* TOP INTERACTIVE PLATFORM TABS (ALL / WEB / MOBILE) WITH CLICK-ANIMATED ICONS */}
        <motion.div
          initial={inModal ? { opacity: 0, y: 22 } : false}
          animate={inModal ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.46, delay: inModal ? 0.34 : 0, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex justify-center"
        >
          <div
            role="tablist"
            aria-label="Filter projects by platform"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0D0D0D]/12 bg-[#E9E9E7] p-1.5 shadow-[0_12px_32px_rgba(13,13,13,0.08)]"
          >
            {PROJECT_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const count = getTabCount(tab.id);
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  whileTap={{ scale: 0.94 }}
                  whileHover={{ y: -1 }}
                  onClick={() => handleTabClick(tab.id)}
                  className={`relative inline-flex items-center gap-2.5 rounded-full px-5 sm:px-6 py-2.5 font-sans text-sm font-medium transition-colors duration-200 cursor-pointer select-none ${
                    isActive
                      ? "text-[#DCDCDC]"
                      : "text-[#0D0D0D]/70 hover:text-[#0D0D0D]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectsActiveTabPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#0D0D0D] shadow-[0_8px_22px_rgba(13,13,13,0.28)]"
                    />
                  )}

                  {/* Click burst ring on icon activation */}
                  {isActive && tabPulse[tab.id] > 0 && (
                    <motion.span
                      key={`burst-${tab.id}-${tabPulse[tab.id]}`}
                      initial={{ scale: 0.6, opacity: 0.55 }}
                      animate={{ scale: 1.45, opacity: 0 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className="pointer-events-none absolute inset-0 rounded-full border border-[#DC4C3A]"
                    />
                  )}

                  <span
                    className={`relative z-10 inline-flex items-center justify-center transition-colors duration-200 ${
                      isActive ? "text-[#DC4C3A]" : "text-[#0D0D0D]/60"
                    }`}
                  >
                    <AnimatedTabIcon
                      tab={tab.id}
                      active={isActive}
                      pulseKey={tabPulse[tab.id]}
                    />
                  </span>

                  <span className="relative z-10 tracking-[-0.01em]">
                    {tab.label}
                  </span>

                  <span
                    className={`relative z-10 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-semibold transition-colors duration-200 ${
                      isActive
                        ? "bg-[#DC4C3A] text-[#0D0D0D]"
                        : "bg-[#0D0D0D]/10 text-[#0D0D0D]/65"
                    }`}
                  >
                    {count}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* RESPONSIVE ANIMATED PROJECTS GRID */}
        <motion.div
          layout
          initial={inModal ? { opacity: 0, y: 34 } : false}
          animate={inModal ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.56, delay: inModal ? 0.5 : 0, ease: [0.16, 1, 0.3, 1] }}
          className={`grid grid-cols-1 ${
            inModal ? "md:grid-cols-2 xl:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-3"
          } gap-6`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <InteractiveProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={handleCardSelect}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Clean Obsidian Detail Modal on Card Click */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0D0D0D]/70 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[28px] bg-[#121212] text-[#DCDCDC] border border-[#DCDCDC]/14 p-7 sm:p-9 shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DC4C3A]/15 border border-[#DC4C3A]/40 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.16em] uppercase text-[#DC4C3A]">
                    <Lock className="h-3 w-3" />
                    <span>
                      {selectedProject.category} · {selectedProject.year}
                    </span>
                  </span>
                  <h3 className="mt-3 font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#F2F2F2]">
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCDCDC]/15 bg-[#DCDCDC]/[0.06] text-[#DCDCDC] hover:border-[#DC4C3A] hover:text-[#DC4C3A] transition-colors cursor-pointer shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 font-sans text-sm sm:text-[15px] leading-relaxed text-[#DCDCDC]/70">
                {selectedProject.description}
              </p>

              <div className="mt-6 border-t border-[#DCDCDC]/12 pt-5">
                <p className="mb-3 font-[family-name:var(--font-roboto-mono)] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#DC4C3A]">
                  FEATURES DELIVERED
                </p>
                <ul className="space-y-2.5">
                  {selectedProject.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 font-sans text-sm leading-relaxed text-[#DCDCDC]/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#DC4C3A] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#DCDCDC]/12 pt-5">
                <p className="mb-3 font-[family-name:var(--font-roboto-mono)] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#DCDCDC]/50">
                  TECH STACK USED
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 rounded-full border border-[#DCDCDC]/15 bg-[#DCDCDC]/[0.06] px-3.5 py-1.5 font-[family-name:var(--font-jetbrains-mono)] text-xs text-[#DCDCDC]"
                    >
                      <SkillIcon
                        name={tech}
                        className="h-3.5 w-3.5 shrink-0 text-[#DC4C3A]"
                      />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
