"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { MenuSectionPreview, type MenuSectionId } from "./MenuSectionPreview";
import { ProjectDetailView } from "./ProjectDetailView";
import { RailNavIcon } from "./RailNavIcon";

interface TopRightMenuProps {
  onNavigate?: (id: string, options?: { immediate?: boolean }) => void;
  onOpenChange?: (isOpen: boolean) => void;
}

type MenuPhase =
  | "closed"
  | "opening-panels"
  | "open"
  | "docking-nav"
  | "cloth-sweep"
  | "section-ready"
  | "closing-menu"
  | "closing-panels";

type ProjectDetailPhase = "idle" | "expanding" | "ready" | "collapsing";

interface CardOriginBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface OrangeShard {
  id: string;
  clipPath: string;
  tint: string;
  from: { x: string; y: string; rotate: number; scale: number };
  enterDelay: number;
  exitDelay: number;
}

/**
 * 18 watertight non-square irregular polygon shards (12 sharp triangles
 * + 6 asymmetric skewed polygons) partitioning 100vw x 100vh with zero gaps.
 */
const ORANGE_SHARDS: OrangeShard[] = [
  // Top Band
  {
    id: "sh-01",
    clipPath: "polygon(0% 0%, 23% 0%, 29% 26%)",
    tint: "#DC4C3A",
    from: { x: "-48vw", y: "-62vh", rotate: -38, scale: 0.72 },
    enterDelay: 0.0,
    exitDelay: 0.16,
  },
  {
    id: "sh-02",
    clipPath: "polygon(0% 0%, 29% 26%, 0% 34%)",
    tint: "#D44533",
    from: { x: "-65vw", y: "-14vh", rotate: 28, scale: 0.75 },
    enterDelay: 0.04,
    exitDelay: 0.12,
  },
  {
    id: "sh-03",
    clipPath: "polygon(23% 0%, 51% 0%, 46% 39%, 29% 26%)",
    tint: "#E15341",
    from: { x: "-12vw", y: "-78vh", rotate: -22, scale: 0.74 },
    enterDelay: 0.08,
    exitDelay: 0.08,
  },
  {
    id: "sh-04",
    clipPath: "polygon(51% 0%, 77% 0%, 72% 28%)",
    tint: "#D84836",
    from: { x: "18vw", y: "-74vh", rotate: 34, scale: 0.72 },
    enterDelay: 0.03,
    exitDelay: 0.14,
  },
  {
    id: "sh-05",
    clipPath: "polygon(51% 0%, 72% 28%, 46% 39%)",
    tint: "#DC4C3A",
    from: { x: "52vw", y: "-58vh", rotate: -42, scale: 0.7 },
    enterDelay: 0.11,
    exitDelay: 0.05,
  },
  {
    id: "sh-06",
    clipPath: "polygon(77% 0%, 100% 0%, 100% 36%, 72% 28%)",
    tint: "#E05240",
    from: { x: "66vw", y: "-26vh", rotate: 26, scale: 0.74 },
    enterDelay: 0.06,
    exitDelay: 0.1,
  },
  // Middle Band
  {
    id: "sh-07",
    clipPath: "polygon(0% 34%, 29% 26%, 21% 74%, 0% 68%)",
    tint: "#DF513F",
    from: { x: "-72vw", y: "10vh", rotate: -24, scale: 0.76 },
    enterDelay: 0.05,
    exitDelay: 0.11,
  },
  {
    id: "sh-08",
    clipPath: "polygon(29% 26%, 46% 39%, 55% 63%)",
    tint: "#D54634",
    from: { x: "-54vw", y: "-46vh", rotate: 44, scale: 0.68 },
    enterDelay: 0.13,
    exitDelay: 0.03,
  },
  {
    id: "sh-09",
    clipPath: "polygon(29% 26%, 55% 63%, 21% 74%)",
    tint: "#DC4C3A",
    from: { x: "-58vw", y: "54vh", rotate: -34, scale: 0.72 },
    enterDelay: 0.09,
    exitDelay: 0.07,
  },
  {
    id: "sh-10",
    clipPath: "polygon(46% 39%, 72% 28%, 55% 63%)",
    tint: "#E25543",
    from: { x: "14vw", y: "-82vh", rotate: -38, scale: 0.7 },
    enterDelay: 0.14,
    exitDelay: 0.02,
  },
  {
    id: "sh-11",
    clipPath: "polygon(72% 28%, 79% 72%, 55% 63%)",
    tint: "#D64735",
    from: { x: "68vw", y: "22vh", rotate: 36, scale: 0.72 },
    enterDelay: 0.1,
    exitDelay: 0.06,
  },
  {
    id: "sh-12",
    clipPath: "polygon(72% 28%, 100% 36%, 100% 64%, 79% 72%)",
    tint: "#DC4C3A",
    from: { x: "74vw", y: "-8vh", rotate: -26, scale: 0.75 },
    enterDelay: 0.02,
    exitDelay: 0.15,
  },
  // Bottom Band
  {
    id: "sh-13",
    clipPath: "polygon(0% 68%, 21% 74%, 27% 100%)",
    tint: "#D94937",
    from: { x: "-64vw", y: "34vh", rotate: 32, scale: 0.72 },
    enterDelay: 0.07,
    exitDelay: 0.09,
  },
  {
    id: "sh-14",
    clipPath: "polygon(0% 68%, 27% 100%, 0% 100%)",
    tint: "#E05240",
    from: { x: "-46vw", y: "66vh", rotate: -40, scale: 0.7 },
    enterDelay: 0.01,
    exitDelay: 0.15,
  },
  {
    id: "sh-15",
    clipPath: "polygon(21% 74%, 55% 63%, 49% 100%, 27% 100%)",
    tint: "#DC4C3A",
    from: { x: "-14vw", y: "78vh", rotate: 22, scale: 0.75 },
    enterDelay: 0.06,
    exitDelay: 0.1,
  },
  {
    id: "sh-16",
    clipPath: "polygon(55% 63%, 79% 72%, 74% 100%, 49% 100%)",
    tint: "#D54634",
    from: { x: "16vw", y: "80vh", rotate: -24, scale: 0.74 },
    enterDelay: 0.12,
    exitDelay: 0.04,
  },
  {
    id: "sh-17",
    clipPath: "polygon(79% 72%, 100% 64%, 100% 100%)",
    tint: "#E25543",
    from: { x: "66vw", y: "36vh", rotate: -34, scale: 0.72 },
    enterDelay: 0.04,
    exitDelay: 0.13,
  },
  {
    id: "sh-18",
    clipPath: "polygon(79% 72%, 100% 100%, 74% 100%)",
    tint: "#DC4C3A",
    from: { x: "48vw", y: "68vh", rotate: 38, scale: 0.7 },
    enterDelay: 0.08,
    exitDelay: 0.08,
  },
];

const MENU_ITEMS: { id: MenuSectionId; index: string; label: string }[] = [
  { id: "home", index: "01", label: "Home" },
  { id: "about", index: "02", label: "About" },
  { id: "experience", index: "03", label: "Experience" },
  { id: "projects", index: "04", label: "Projects" },
  { id: "skills", index: "05", label: "Skills" },
  { id: "contact", index: "06", label: "Contact" },
];

const ENTER_EASE = [0.16, 1, 0.3, 1] as const;
const EXIT_EASE = [0.55, 0, 0.25, 1] as const;
const CLOTH_EASE = [0.64, 0, 0.24, 1] as const;

// Flowing silk / cloth wave SVG path keyframes for the rising #DCDCDC sheet
const CLOTH_FRONT_PATHS = [
  "M0,180 L0,180 Q360,180 720,180 T1440,180 L1440,180 Z",
  "M0,180 L0,115 Q260,10 640,95 T1440,60 L1440,180 Z",
  "M0,180 L0,65 Q380,150 780,35 T1440,95 L1440,180 Z",
  "M0,180 L0,145 Q420,90 880,155 T1440,130 L1440,180 Z",
  "M0,180 L0,180 Q360,180 720,180 T1440,180 L1440,180 Z",
];

const CLOTH_BACK_PATHS = [
  "M0,180 L0,180 Q360,180 720,180 T1440,180 L1440,180 Z",
  "M0,180 L0,90 Q340,155 740,40 T1440,95 L1440,180 Z",
  "M0,180 L0,120 Q280,15 680,110 T1440,50 L1440,180 Z",
  "M0,180 L0,150 Q480,115 920,160 T1440,140 L1440,180 Z",
  "M0,180 L0,180 Q360,180 720,180 T1440,180 L1440,180 Z",
];

function getLetterParticleVector(rowIdx: number, charIdx: number) {
  const seed = rowIdx * 13 + charIdx * 7 + 3;
  const xOptions = [
    "-42vw",
    "38vw",
    "-26vw",
    "46vw",
    "-34vw",
    "24vw",
    "-48vw",
    "32vw",
    "14vw",
    "-18vw",
  ];
  const yOptions = [
    "-36vh",
    "34vh",
    "-22vh",
    "40vh",
    "-44vh",
    "26vh",
    "-16vh",
    "30vh",
    "-28vh",
    "20vh",
  ];
  const rotOptions = [-48, 42, -32, 54, -40, 28, -56, 36, -24, 46];

  return {
    x: xOptions[seed % xOptions.length],
    y: yOptions[(seed * 3 + rowIdx) % yOptions.length],
    rotate: rotOptions[(seed * 5 + charIdx) % rotOptions.length],
    scale: 0.45 + (seed % 4) * 0.1,
  };
}

export function TopRightCtaButton({
  onNavigate,
  onOpenChange,
}: TopRightMenuProps) {
  void onNavigate;

  const [phase, setPhase] = useState<MenuPhase>("closed");
  const [hoveredBtn, setHoveredBtn] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [hoveredRailItem, setHoveredRailItem] = useState<MenuSectionId | null>(null);
  const [iconRecreateMap, setIconRecreateMap] = useState<Record<MenuSectionId, number>>({
    home: 0,
    about: 0,
    experience: 0,
    projects: 0,
    skills: 0,
    contact: 0,
  });
  const [brandHoverKey, setBrandHoverKey] = useState(0);
  const [activeSection, setActiveSection] = useState<MenuSectionId | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [projectPhase, setProjectPhase] = useState<ProjectDetailPhase>("idle");
  const [cardOrigin, setCardOrigin] = useState<CardOriginBox>({
    left: 48,
    top: 140,
    width: 380,
    height: 360,
  });
  const [clothWaveKey, setClothWaveKey] = useState(0);
  const [rightPaneEl, setRightPaneEl] = useState<HTMLDivElement | null>(null);
  const rightContainerRef = useRef<HTMLDivElement | null>(null);
  const rightPaneRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const projectTimersRef = useRef<number[]>([]);

  const setRightPaneNode = useCallback((node: HTMLDivElement | null) => {
    rightPaneRef.current = node;
    setRightPaneEl(node);
  }, []);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const clearProjectTimers = useCallback(() => {
    projectTimersRef.current.forEach((id) => window.clearTimeout(id));
    projectTimersRef.current = [];
  }, []);

  const isOverlayMounted = phase !== "closed";
  const isButtonOpenState =
    phase === "opening-panels" ||
    phase === "open" ||
    phase === "docking-nav" ||
    phase === "cloth-sweep" ||
    phase === "section-ready";

  const isDocked =
    phase === "docking-nav" ||
    phase === "cloth-sweep" ||
    phase === "section-ready";

  const isClothSweepingOrDone =
    phase === "cloth-sweep" || phase === "section-ready";

  const showRightSection = phase === "section-ready" && activeSection !== null;

  const isProjectOverlayMounted = projectPhase !== "idle";
  const isCardExpanded =
    projectPhase === "expanding" || projectPhase === "ready";
  const showProjectDetailContent =
    projectPhase === "ready" && selectedProject !== null;

  const showPersistentNav =
    phase === "open" ||
    phase === "docking-nav" ||
    phase === "cloth-sweep" ||
    phase === "section-ready";

  const shardsAssembled =
    phase === "opening-panels" ||
    phase === "open" ||
    phase === "docking-nav" ||
    phase === "cloth-sweep" ||
    phase === "section-ready" ||
    phase === "closing-menu";

  const openMenu = useCallback(() => {
    if (phase !== "closed") return;
    clearTimers();
    clearProjectTimers();
    setHoveredBtn(false);
    setActiveSection(null);
    setSelectedProject(null);
    setProjectPhase("idle");
    setPhase("opening-panels");
    onOpenChange?.(true);

    const t1 = window.setTimeout(() => {
      setPhase("open");
    }, 780);
    timersRef.current.push(t1);
  }, [phase, clearTimers, clearProjectTimers, onOpenChange]);

  const closeMenu = useCallback(() => {
    if (
      phase === "closed" ||
      phase === "closing-menu" ||
      phase === "closing-panels"
    ) {
      return;
    }
    clearTimers();
    clearProjectTimers();
    setHoveredLink(null);
    setHoveredRailItem(null);
    setProjectPhase("idle");
    setSelectedProject(null);

    const wasDocked =
      phase === "docking-nav" ||
      phase === "cloth-sweep" ||
      phase === "section-ready";

    setPhase("closing-menu");

    const t1 = window.setTimeout(
      () => {
        setActiveSection(null);
        setPhase("closing-panels");
      },
      wasDocked ? 280 : 380
    );

    const t2 = window.setTimeout(
      () => {
        setPhase("closed");
        onOpenChange?.(false);
      },
      wasDocked ? 1160 : 1260
    );

    timersRef.current.push(t1, t2);
  }, [phase, clearTimers, clearProjectTimers, onOpenChange]);

  const handleOpenProjectDetail = useCallback(
    (project: ProjectItem, sourceRect?: DOMRect) => {
      clearProjectTimers();

      // Measure clicked card's exact rect inside the right main body container
      const containerRect = rightContainerRef.current?.getBoundingClientRect();
      if (containerRect && sourceRect) {
        setCardOrigin({
          left: sourceRect.left - containerRect.left,
          top: sourceRect.top - containerRect.top,
          width: sourceRect.width,
          height: sourceRect.height,
        });
      } else if (containerRect) {
        setCardOrigin({
          left: containerRect.width * 0.25,
          top: containerRect.height * 0.25,
          width: containerRect.width * 0.4,
          height: 360,
        });
      }

      setSelectedProject(project);
      setProjectPhase("expanding");

      // After the orange card expands cleanly to fill the main body & fades out its preview text, reveal full details
      const t1 = window.setTimeout(() => {
        setProjectPhase("ready");
      }, 620);
      projectTimersRef.current.push(t1);
    },
    [clearProjectTimers]
  );

  const handleCloseProjectDetail = useCallback(() => {
    if (projectPhase === "idle" || projectPhase === "collapsing") return;
    clearProjectTimers();
    setProjectPhase("collapsing");

    const t1 = window.setTimeout(() => {
      setProjectPhase("idle");
      setSelectedProject(null);
    }, 640);
    projectTimersRef.current.push(t1);
  }, [projectPhase, clearProjectTimers]);

  const handleSwitchProjectInDetail = useCallback((nextProject: ProjectItem) => {
    setSelectedProject(nextProject);
  }, []);

  const handleSelectMenuItem = useCallback(
    (sectionId: MenuSectionId) => {
      setHoveredLink(null);
      setIconRecreateMap((prev) => ({
        ...prev,
        [sectionId]: prev[sectionId] + 1,
      }));

      // Already in split view: smoothly switch section (and exit project detail if open)
      if (phase === "section-ready") {
        if (projectPhase !== "idle") {
          setActiveSection(sectionId);
          handleCloseProjectDetail();
        } else {
          setActiveSection(sectionId);
        }
        if (rightPaneRef.current) {
          rightPaneRef.current.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      if (phase !== "open" && phase !== "docking-nav" && phase !== "cloth-sweep") {
        return;
      }

      clearTimers();
      setActiveSection(sectionId);

      // Stage 1: Compact & dock menu cleanly into the narrow dark left icon rail (still on #DC4C3A)
      setPhase("docking-nav");

      // Stage 2: Flowing cloth #DCDCDC rises from bottom, forcefully pushing #DC4C3A orange upward
      const t1 = window.setTimeout(() => {
        setClothWaveKey((k) => k + 1);
        setPhase("cloth-sweep");
      }, 540);

      // Stage 3: Cloth sweep finishes -> reveal section label first, then section content one by one
      const t2 = window.setTimeout(() => {
        setPhase("section-ready");
      }, 1500);

      timersRef.current.push(t1, t2);
    },
    [phase, projectPhase, clearTimers, handleCloseProjectDetail]
  );

  const handleBackToFullMenu = useCallback(() => {
    clearTimers();
    clearProjectTimers();
    setHoveredLink(null);
    setHoveredRailItem(null);
    setProjectPhase("idle");
    setSelectedProject(null);
    setActiveSection(null);
    setPhase("open");
  }, [clearTimers, clearProjectTimers]);

  const handleToggle = () => {
    if (phase === "closed") {
      openMenu();
    } else if (isButtonOpenState) {
      closeMenu();
    }
  };

  useEffect(() => {
    if (!isOverlayMounted) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOverlayMounted, closeMenu]);

  useEffect(() => {
    return () => {
      clearTimers();
      clearProjectTimers();
    };
  }, [clearTimers, clearProjectTimers]);

  return (
    <>
      {/* SIMPLE FIXED TOP-RIGHT BUTTON (Theme Orange when closed, Obsidian Close when open) */}
      <div className="fixed top-5 right-5 sm:top-7 sm:right-8 z-[75]">
        <div
          className="relative inline-flex items-center"
          onMouseEnter={() => setHoveredBtn(true)}
          onMouseLeave={() => setHoveredBtn(false)}
        >
          <AnimatePresence>
            {hoveredBtn && phase === "closed" && (
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.9, opacity: 0.55 }}
                animate={{ scale: 1.34, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1.15,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#DC4C3A]"
              />
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={handleToggle}
            aria-label={isButtonOpenState ? "Close menu" : "Open navigation menu"}
            aria-expanded={isButtonOpenState}
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.93 }}
            animate={{
              backgroundColor: isButtonOpenState ? "#0D0D0D" : "#DC4C3A",
              color: isButtonOpenState ? "#DCDCDC" : "#0D0D0D",
            }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="relative z-10 inline-flex h-11 sm:h-12 items-center gap-2.5 rounded-full px-5 sm:px-6 font-sans text-xs sm:text-[13px] font-bold tracking-[0.08em] uppercase shadow-[0_12px_30px_rgba(13,13,13,0.18)] cursor-pointer select-none"
          >
            <span className="relative flex h-3.5 w-4 flex-col items-center justify-center">
              <motion.span
                animate={{
                  rotate: isButtonOpenState ? 45 : 0,
                  y: isButtonOpenState ? 0 : -3.5,
                  backgroundColor: isButtonOpenState ? "#DC4C3A" : "#0D0D0D",
                }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="absolute h-[2px] w-4 rounded-full"
              />
              <motion.span
                animate={{
                  rotate: isButtonOpenState ? -45 : 0,
                  y: isButtonOpenState ? 0 : 3.5,
                  backgroundColor: isButtonOpenState ? "#DC4C3A" : "#0D0D0D",
                }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="absolute h-[2px] w-4 rounded-full"
              />
            </span>

            <span>{isButtonOpenState ? "Close" : "Menu"}</span>
          </motion.button>

          {/* Animated Hand-Drawn Vector Callout ("Click me!") on Hover when Closed */}
          <AnimatePresence>
            {hoveredBtn && phase === "closed" && (
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, y: 10, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 340, damping: 24 }}
                className="pointer-events-none absolute right-3 top-full mt-2 flex items-start gap-1.5 select-none"
              >
                <motion.div
                  animate={{ y: [0, -4, 0], rotate: [-2, 1.5, -2] }}
                  transition={{
                    duration: 1.9,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0D] px-3.5 py-1.5 text-[#DCDCDC] border border-[#DC4C3A]/45 shadow-[0_12px_28px_rgba(13,13,13,0.3)] whitespace-nowrap"
                >
                  <motion.svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4 text-[#DC4C3A] shrink-0"
                    animate={{ scale: [1, 0.86, 1.08, 1] }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <motion.path
                      d="M12 2.5V5M6.2 5.2L7.9 6.9M17.8 5.2L16.1 6.9"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: [0.4, 1, 0.4] }}
                      transition={{
                        pathLength: { duration: 0.35 },
                        opacity: { duration: 1.2, repeat: Infinity },
                      }}
                    />
                    <path
                      d="M9.2 8.2L17.4 12.1L13.5 13.7L11.8 17.6L9.2 8.2Z"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinejoin="round"
                    />
                  </motion.svg>

                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold tracking-[0.06em]">
                    Click me!
                  </span>
                </motion.div>

                <motion.svg
                  viewBox="0 0 58 56"
                  fill="none"
                  className="h-12 w-12 text-[#0D0D0D] shrink-0 -ml-1 -mt-1"
                  animate={{ y: [0, -3, 0] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <motion.path
                    d="M8 46C24 44 40 32 42 10"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.path
                    d="M33 17L42.5 8.5L49 19"
                    stroke="#DC4C3A"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                  <motion.path
                    d="M50 7L54 4M26 7L24 3"
                    stroke="#DC4C3A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: [0.5, 1, 0.5] }}
                    transition={{
                      scale: { delay: 0.35, duration: 0.25 },
                      opacity: { delay: 0.35, duration: 1.3, repeat: Infinity },
                    }}
                  />
                </motion.svg>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* FULL-SCREEN 100vh x 100vw PERSISTENT MENU MODAL */}
      {isOverlayMounted && (
        <div
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Full screen navigation modal"
          className="fixed inset-0 z-[60] h-screen w-screen overflow-hidden"
        >
          {/* BACKGROUND LAYER 1: 18 IRREGULAR POLYGON SHARDS */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {ORANGE_SHARDS.map((shard) => {
              const isClosing = phase === "closing-panels";
              return (
                <motion.div
                  key={shard.id}
                  initial={{
                    x: shard.from.x,
                    y: shard.from.y,
                    rotate: shard.from.rotate,
                    scale: shard.from.scale,
                    opacity: 0.88,
                  }}
                  animate={
                    shardsAssembled
                      ? { x: "0%", y: "0%", rotate: 0, scale: 1, opacity: 1 }
                      : {
                          x: shard.from.x,
                          y: shard.from.y,
                          rotate: shard.from.rotate,
                          scale: shard.from.scale,
                          opacity: 0.88,
                        }
                  }
                  transition={{
                    duration: isClosing ? 0.68 : 0.78,
                    delay: isClosing ? shard.exitDelay : shard.enterDelay,
                    ease: isClosing ? EXIT_EASE : ENTER_EASE,
                  }}
                  style={{
                    clipPath: shard.clipPath,
                    WebkitClipPath: shard.clipPath,
                    backgroundColor: shard.tint,
                  }}
                  className="absolute inset-0 will-change-transform"
                />
              );
            })}

            {/* BACKGROUND LAYER 2: SOLID #DC4C3A ORANGE LAYER PUSHED UPWARD BY RISING CLOTH */}
            <motion.div
              initial={{ opacity: 0, y: "0%" }}
              animate={{
                opacity:
                  phase === "open" ||
                  phase === "docking-nav" ||
                  phase === "cloth-sweep" ||
                  phase === "closing-menu"
                    ? 1
                    : 0,
                y: isClothSweepingOrDone ? "-106%" : "0%",
              }}
              transition={{
                opacity: { duration: 0.18 },
                y: { duration: 0.96, ease: CLOTH_EASE },
              }}
              className="absolute inset-0 bg-[#DC4C3A] will-change-transform"
            />

            {/* BACKGROUND LAYER 3: RISING HERO #DCDCDC SILK/CLOTH SHEET SURGING FROM BOTTOM TO TOP */}
            <motion.div
              key={`cloth-sheet-${clothWaveKey}`}
              initial={{ y: "118%" }}
              animate={{
                y: isClothSweepingOrDone ? "0%" : "118%",
              }}
              transition={{
                duration: 0.96,
                ease: CLOTH_EASE,
              }}
              className="absolute inset-0 bg-[#DCDCDC] will-change-transform"
            >
              {/* Flowing Multi-Layer Silk/Cloth Wave Crest at the Leading Top Edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-[176px] inset-x-0 h-[180px] w-full overflow-visible"
              >
                <svg
                  viewBox="0 0 1440 180"
                  preserveAspectRatio="none"
                  className="h-full w-full block"
                >
                  <motion.path
                    fill="#B63727"
                    fillOpacity="0.34"
                    initial={{ d: CLOTH_BACK_PATHS[0] }}
                    animate={
                      isClothSweepingOrDone
                        ? { d: CLOTH_BACK_PATHS }
                        : { d: CLOTH_BACK_PATHS[0] }
                    }
                    transition={{
                      duration: 0.94,
                      ease: CLOTH_EASE,
                      times: [0, 0.22, 0.52, 0.8, 1],
                    }}
                    style={{ transform: "translateY(-14px)" }}
                  />
                  <motion.path
                    fill="#EAEAE8"
                    fillOpacity="0.65"
                    initial={{ d: CLOTH_BACK_PATHS[0] }}
                    animate={
                      isClothSweepingOrDone
                        ? { d: CLOTH_BACK_PATHS }
                        : { d: CLOTH_BACK_PATHS[0] }
                    }
                    transition={{
                      duration: 1.02,
                      ease: CLOTH_EASE,
                      times: [0, 0.25, 0.55, 0.82, 1],
                    }}
                  />
                  <motion.path
                    fill="#DCDCDC"
                    stroke="#0D0D0D"
                    strokeOpacity="0.08"
                    strokeWidth="2"
                    initial={{ d: CLOTH_FRONT_PATHS[0] }}
                    animate={
                      isClothSweepingOrDone
                        ? { d: CLOTH_FRONT_PATHS }
                        : { d: CLOTH_FRONT_PATHS[0] }
                    }
                    transition={{
                      duration: 0.98,
                      ease: CLOTH_EASE,
                      times: [0, 0.28, 0.56, 0.84, 1],
                    }}
                  />
                </svg>
              </div>
            </motion.div>
          </div>

          {/* FOREGROUND LAYER: FULL PARTICLE MENU -> SLEEK OBSIDIAN LEFT ICON RAIL + RIGHT SECTION CANVAS */}
          <AnimatePresence>
            {showPersistentNav && (
              <motion.div
                key="persistent-modal-shell"
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 1 }}
                transition={{ duration: 0.36 }}
                className={`relative z-10 flex h-full w-full flex-col lg:flex-row transition-colors duration-500 ${
                  showRightSection
                    ? "lg:bg-[#0D0D0D] lg:p-2.5 lg:pl-0"
                    : "bg-transparent"
                }`}
              >
                {/* LEFT NAVIGATION RAIL: STAYS SLEEK OBSIDIAN #0D0D0D WITH THEME-ORANGE ACTIVE ICON */}
                <motion.aside
                  layout
                  transition={{
                    layout: { type: "spring", stiffness: 200, damping: 27, mass: 0.9 },
                  }}
                  aria-label="Primary navigation"
                  className={
                    isDocked
                      ? "relative z-30 shrink-0 w-full lg:w-[82px] bg-[#0D0D0D] text-[#DCDCDC] flex lg:flex-col items-center justify-center lg:justify-start gap-2.5 sm:gap-3 px-4 pt-20 pb-3.5 lg:py-6 lg:px-0 shadow-[0_14px_40px_rgba(0,0,0,0.35)] lg:shadow-none"
                      : "w-full h-full flex items-center justify-center px-6 sm:px-12 md:px-20 text-[#0D0D0D]"
                  }
                >
                  {/* Top Geometric Monogram Mark in Docked Rail (Click to Expand Full Menu) */}
                  {isDocked && (
                    <motion.button
                      type="button"
                      onClick={handleBackToFullMenu}
                      onMouseEnter={() => setBrandHoverKey((k) => k + 1)}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.38, delay: 0.08, ease: ENTER_EASE }}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      title="Back to Full Menu"
                      aria-label="Back to full menu"
                      className="group relative z-10 lg:mb-5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-[#DCDCDC] hover:text-[#DC4C3A] transition-colors cursor-pointer"
                    >
                      <motion.svg
                        key={`brand-${brandHoverKey}`}
                        viewBox="0 0 28 28"
                        fill="none"
                        className="h-7 w-7"
                        initial={brandHoverKey > 0 ? { rotate: -90, scale: 0.8 } : false}
                        animate={{ rotate: 0, scale: 1 }}
                        transition={{ type: "spring", stiffness: 360, damping: 20 }}
                      >
                        <motion.path
                          d="M14 4C8.5 4 4 8.5 4 14C4 19.5 8.5 24 14 24H24V14C24 8.5 19.5 4 14 4Z"
                          fill="currentColor"
                          initial={{ scale: 0.85, opacity: 0.4 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.32 }}
                        />
                        <circle cx="14" cy="14" r="5.2" fill="#0D0D0D" />
                        <motion.circle
                          cx="14"
                          cy="14"
                          r="2"
                          fill="#DC4C3A"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.12, type: "spring", stiffness: 460, damping: 16 }}
                        />
                      </motion.svg>

                      {/* Tooltip */}
                      <span className="pointer-events-none hidden lg:block absolute left-full ml-3 whitespace-nowrap rounded-full bg-[#0D0D0D] border border-[#DC4C3A]/45 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-semibold tracking-[0.12em] uppercase text-[#DCDCDC] opacity-0 -translate-x-1 shadow-xl transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
                        Full Menu
                      </span>
                    </motion.button>
                  )}

                  {/* MENU ITEMS */}
                  <motion.nav
                    layout
                    transition={{
                      layout: { type: "spring", stiffness: 200, damping: 27, mass: 0.9 },
                    }}
                    className={
                      isDocked
                        ? "relative z-10 flex lg:flex-col items-center justify-center gap-2 sm:gap-2.5 lg:gap-3"
                        : "relative z-10 flex w-full max-w-4xl flex-col"
                    }
                  >
                    {MENU_ITEMS.map((item, idx) => {
                      const isActive = activeSection === item.id;
                      const isItemHovered = hoveredLink === item.id;
                      const isRailHovered = hoveredRailItem === item.id;
                      const isDimmed =
                        !isDocked && hoveredLink !== null && !isItemHovered;
                      const letters = Array.from(item.label);
                      const indexVec = getLetterParticleVector(idx, 0);
                      const arrowVec = getLetterParticleVector(
                        idx,
                        letters.length + 2
                      );
                      const reverseRowDelay = (MENU_ITEMS.length - 1 - idx) * 0.018;

                      // DOCKED MODE: Sleek circular icon-only buttons on obsidian #0D0D0D rail
                      // with #DC4C3A theme-orange active circle & hover-recreating high-level SVG icons!
                      if (isDocked) {
                        return (
                          <motion.button
                            key={item.id}
                            layout
                            type="button"
                            onClick={() => handleSelectMenuItem(item.id)}
                            onMouseEnter={() => {
                              setHoveredRailItem(item.id);
                              setIconRecreateMap((prev) => ({
                                ...prev,
                                [item.id]: prev[item.id] + 1,
                              }));
                            }}
                            onMouseLeave={() => setHoveredRailItem(null)}
                            aria-label={item.label}
                            aria-current={isActive ? "page" : undefined}
                            initial={{ opacity: 0, scale: 0.65 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              layout: {
                                type: "spring",
                                stiffness: 220,
                                damping: 26,
                              },
                              duration: 0.34,
                              delay: idx * 0.035,
                              ease: ENTER_EASE,
                            }}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.92 }}
                            className={`group relative flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-200 cursor-pointer select-none ${
                              isActive
                                ? "text-[#0D0D0D]"
                                : "text-[#DCDCDC]/65 hover:text-[#DC4C3A]"
                            }`}
                          >
                            {/* Sliding Theme-Orange Active Circle */}
                            {isActive && (
                              <motion.span
                                layoutId="compactRailActiveCircle"
                                transition={{
                                  type: "spring",
                                  stiffness: 360,
                                  damping: 26,
                                }}
                                className="absolute inset-0 rounded-full bg-[#DC4C3A] shadow-[0_0_24px_rgba(220,76,58,0.45)]"
                              />
                            )}

                            {/* Subtle circular halo on hover when inactive */}
                            {!isActive && isRailHovered && (
                              <motion.span
                                layoutId="compactRailHoverHalo"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.18 }}
                                className="absolute inset-0 rounded-full bg-[#DCDCDC]/[0.09] border border-[#DC4C3A]/35"
                              />
                            )}

                            <span className="relative z-10 inline-flex items-center justify-center">
                              <RailNavIcon
                                section={item.id}
                                active={isActive}
                                recreateKey={iconRecreateMap[item.id]}
                              />
                            </span>

                            {/* Crisp Floating Label Tooltip to the Right of the Rail */}
                            <AnimatePresence>
                              {isRailHovered && (
                                <motion.span
                                  initial={{ opacity: 0, x: -8, scale: 0.92 }}
                                  animate={{ opacity: 1, x: 0, scale: 1 }}
                                  exit={{ opacity: 0, x: -6, scale: 0.94 }}
                                  transition={{
                                    type: "spring",
                                    stiffness: 420,
                                    damping: 26,
                                  }}
                                  className="pointer-events-none hidden lg:inline-flex items-center gap-2 absolute left-full ml-3.5 z-50 whitespace-nowrap rounded-full bg-[#0D0D0D] border border-[#DC4C3A]/50 px-3.5 py-1.5 shadow-[0_12px_30px_rgba(13,13,13,0.4)]"
                                >
                                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold text-[#DC4C3A]">
                                    {item.index}
                                  </span>
                                  <span className="font-sans text-xs font-bold uppercase tracking-[0.08em] text-[#DCDCDC]">
                                    {item.label}
                                  </span>
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </motion.button>
                        );
                      }

                      // FULL CENTERED PARTICLE MENU MODE (ON #DC4C3A ORANGE)
                      return (
                        <motion.button
                          key={item.id}
                          layout
                          type="button"
                          onClick={() => handleSelectMenuItem(item.id)}
                          onMouseEnter={() => setHoveredLink(item.id)}
                          onMouseLeave={() => setHoveredLink(null)}
                          animate={{ opacity: isDimmed ? 0.36 : 1 }}
                          transition={{
                            layout: {
                              type: "spring",
                              stiffness: 200,
                              damping: 26,
                              mass: 0.9,
                            },
                            opacity: { duration: 0.2 },
                          }}
                          className="group relative flex w-full items-center justify-between py-4 sm:py-5 text-left cursor-pointer select-none"
                        >
                          {idx === 0 && (
                            <motion.span
                              aria-hidden="true"
                              initial={{ scaleX: 0, opacity: 0 }}
                              animate={{ scaleX: 1, opacity: 1 }}
                              exit={{
                                scaleX: 0,
                                opacity: 0,
                                transition: { duration: 0.24, ease: EXIT_EASE },
                              }}
                              transition={{
                                duration: 0.55,
                                delay: 0.16,
                                ease: ENTER_EASE,
                              }}
                              className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-[#0D0D0D]/20"
                            />
                          )}

                          <motion.span
                            aria-hidden="true"
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={{ scaleX: 1, opacity: 1 }}
                            exit={{
                              scaleX: 0,
                              opacity: 0,
                              transition: {
                                duration: 0.24,
                                delay: reverseRowDelay,
                                ease: EXIT_EASE,
                              },
                            }}
                            transition={{
                              duration: 0.55,
                              delay: 0.12 + idx * 0.04,
                              ease: ENTER_EASE,
                            }}
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-[#0D0D0D]/20"
                          />

                          <div className="relative z-10 flex items-baseline gap-4 sm:gap-7">
                            <motion.span
                              layout="position"
                              initial={{
                                x: indexVec.x,
                                y: indexVec.y,
                                rotate: indexVec.rotate,
                                scale: indexVec.scale,
                                opacity: 0,
                              }}
                              animate={{
                                x: 0,
                                y: 0,
                                rotate: 0,
                                scale: 1,
                                opacity: 1,
                              }}
                              exit={{
                                x: indexVec.x,
                                y: indexVec.y,
                                rotate: indexVec.rotate,
                                scale: indexVec.scale,
                                opacity: 0,
                                transition: {
                                  duration: 0.34,
                                  delay: reverseRowDelay,
                                  ease: EXIT_EASE,
                                },
                              }}
                              transition={{
                                duration: 0.68,
                                delay: idx * 0.04,
                                ease: ENTER_EASE,
                                opacity: { duration: 0.28, delay: idx * 0.04 },
                              }}
                              className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs sm:text-sm font-bold tracking-[0.14em] text-[#0D0D0D]/60 group-hover:text-[#DCDCDC] transition-colors duration-200 will-change-transform"
                            >
                              {item.index}
                            </motion.span>

                            <motion.span
                              layout="position"
                              animate={{ x: isItemHovered ? 16 : 0 }}
                              transition={{
                                type: "spring",
                                stiffness: 320,
                                damping: 24,
                              }}
                              className="inline-flex items-baseline font-sans text-3xl sm:text-5xl md:text-6xl font-black uppercase leading-[0.95] tracking-[-0.04em] text-[#0D0D0D] group-hover:text-[#DCDCDC] transition-colors duration-200"
                            >
                              {letters.map((char, charIdx) => {
                                const vec = getLetterParticleVector(
                                  idx,
                                  charIdx + 1
                                );
                                const enterDelay =
                                  idx * 0.035 + charIdx * 0.022;
                                const exitDelay =
                                  reverseRowDelay + charIdx * 0.012;

                                return (
                                  <motion.span
                                    key={`${item.id}-${charIdx}`}
                                    initial={{
                                      x: vec.x,
                                      y: vec.y,
                                      rotate: vec.rotate,
                                      scale: vec.scale,
                                      opacity: 0,
                                    }}
                                    animate={{
                                      x: 0,
                                      y: 0,
                                      rotate: 0,
                                      scale: 1,
                                      opacity: 1,
                                    }}
                                    exit={{
                                      x: vec.x,
                                      y: vec.y,
                                      rotate: vec.rotate,
                                      scale: vec.scale,
                                      opacity: 0,
                                      transition: {
                                        duration: 0.34,
                                        delay: exitDelay,
                                        ease: EXIT_EASE,
                                      },
                                    }}
                                    transition={{
                                      duration: 0.72,
                                      delay: enterDelay,
                                      ease: ENTER_EASE,
                                      opacity: {
                                        duration: 0.28,
                                        delay: enterDelay,
                                      },
                                    }}
                                    className="inline-block will-change-transform"
                                  >
                                    {char}
                                  </motion.span>
                                );
                              })}
                            </motion.span>
                          </div>

                          <motion.span
                            layout="position"
                            initial={{
                              x: arrowVec.x,
                              y: arrowVec.y,
                              rotate: arrowVec.rotate,
                              scale: arrowVec.scale,
                              opacity: 0,
                            }}
                            animate={{
                              x: 0,
                              y: 0,
                              rotate: isItemHovered ? 45 : 0,
                              scale: isItemHovered ? 1.12 : 1,
                              opacity: 1,
                            }}
                            exit={{
                              x: arrowVec.x,
                              y: arrowVec.y,
                              rotate: arrowVec.rotate,
                              scale: arrowVec.scale,
                              opacity: 0,
                              transition: {
                                duration: 0.34,
                                delay: reverseRowDelay,
                                ease: EXIT_EASE,
                              },
                            }}
                            transition={{
                              duration: 0.7,
                              delay: 0.08 + idx * 0.04,
                              ease: ENTER_EASE,
                              rotate: { type: "spring", stiffness: 340, damping: 22 },
                              scale: { type: "spring", stiffness: 340, damping: 22 },
                            }}
                            className="relative z-10 inline-flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-[#0D0D0D]/30 bg-transparent text-[#0D0D0D] group-hover:border-[#0D0D0D] group-hover:bg-[#0D0D0D] group-hover:text-[#DC4C3A] transition-colors duration-200 will-change-transform"
                          >
                            <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
                          </motion.span>
                        </motion.button>
                      );
                    })}
                  </motion.nav>
                </motion.aside>

                {/* RIGHT SIDE AREA: CURVED #DCDCDC CANVAS + EXPANDING-FROM-CARD #DC4C3A PROJECT DETAIL MORPH */}
                {isDocked && (
                  <div
                    ref={rightContainerRef}
                    className={`relative flex-1 h-full overflow-hidden transition-all duration-500 ${
                      showRightSection
                        ? "bg-[#DCDCDC] lg:rounded-[28px] lg:shadow-[-8px_0_32px_rgba(0,0,0,0.22)]"
                        : "bg-transparent"
                    }`}
                  >
                    {/* Standard Section Scroll Container */}
                    <div
                      ref={setRightPaneNode}
                      data-lenis-prevent
                      className={`relative h-full w-full overflow-y-auto ${
                        activeSection === "experience" || activeSection === "contact"
                          ? "p-0"
                          : "pt-4 lg:pt-16 pb-10"
                      }`}
                    >
                      <AnimatePresence mode="wait">
                        {showRightSection && activeSection && (
                          <motion.div
                            key={activeSection}
                            initial={
                              activeSection === "experience"
                                ? { opacity: 0 }
                                : { opacity: 0, y: 18 }
                            }
                            animate={
                              activeSection === "experience"
                                ? { opacity: 1 }
                                : { opacity: 1, y: 0 }
                            }
                            exit={
                              activeSection === "experience"
                                ? { opacity: 0 }
                                : { opacity: 0, y: -16 }
                            }
                            transition={{ duration: 0.35, ease: ENTER_EASE }}
                            className="min-h-full w-full"
                          >
                            <MenuSectionPreview
                              sectionId={activeSection}
                              scroller={rightPaneEl}
                              onSelectProject={handleOpenProjectDetail}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* SHARED-CARD EXPANSION LAYER: CLICKED CARD GROWS INTO FULL #DC4C3A BODY, FADES ITS TEXT OUT, THEN REVEALS PROJECT DETAILS */}
                    {isProjectOverlayMounted && selectedProject && (
                      <div className="absolute inset-0 z-30 h-full w-full overflow-hidden">
                        {/* Expanding Orange Card Shell Starting at the Exact Clicked Card Position */}
                        <motion.div
                          initial={{
                            left: cardOrigin.left,
                            top: cardOrigin.top,
                            width: cardOrigin.width,
                            height: cardOrigin.height,
                            borderRadius: 26,
                          }}
                          animate={
                            isCardExpanded
                              ? {
                                  left: 0,
                                  top: 0,
                                  width: "100%",
                                  height: "100%",
                                  borderRadius: 0,
                                }
                              : {
                                  left: cardOrigin.left,
                                  top: cardOrigin.top,
                                  width: cardOrigin.width,
                                  height: cardOrigin.height,
                                  borderRadius: 26,
                                }
                          }
                          transition={{
                            duration: projectPhase === "collapsing" ? 0.56 : 0.64,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute overflow-hidden bg-[#DC4C3A] shadow-[0_28px_80px_rgba(220,76,58,0.42)] will-change-transform"
                        >
                          {/* Preview Card Text Smoothly Fades Away as the Orange Expands Outward */}
                          <motion.div
                            aria-hidden="true"
                            initial={{ opacity: 1, y: 0 }}
                            animate={{
                              opacity: isCardExpanded ? 0 : 1,
                              y: isCardExpanded ? -14 : 0,
                            }}
                            transition={{
                              duration: isCardExpanded ? 0.28 : 0.32,
                              delay: isCardExpanded ? 0.04 : 0.24,
                              ease: "easeOut",
                            }}
                            className="pointer-events-none flex h-full w-full flex-col justify-between p-7 sm:p-8 text-[#0D0D0D]"
                          >
                            <div className="max-w-[82%]">
                              <span className="font-[family-name:var(--font-roboto-mono)] text-xs font-bold tracking-[0.08em]">
                                {selectedProject.year}
                              </span>
                              <h3 className="mt-2.5 font-sans text-xl sm:text-[23px] font-semibold leading-[1.18] tracking-[-0.03em]">
                                {selectedProject.title}
                              </h3>
                              <p className="mt-2.5 font-sans text-xs sm:text-[13px] leading-[1.55] line-clamp-2 text-[#0D0D0D]/80">
                                {selectedProject.description}
                              </p>
                            </div>
                          </motion.div>

                          {/* GSAP + Lenis Smooth Project Details Appear Cleanly Once Card Fills Full Body */}
                          <AnimatePresence mode="wait">
                            {showProjectDetailContent && (
                              <motion.div
                                key={selectedProject.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.24, ease: "easeOut" }}
                                className="absolute inset-0 z-10 h-full w-full"
                              >
                                <ProjectDetailView
                                  project={selectedProject}
                                  onBack={handleCloseProjectDetail}
                                  onSelectAnother={handleSwitchProjectInDetail}
                                />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}
