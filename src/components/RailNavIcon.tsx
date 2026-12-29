"use client";

import { motion } from "framer-motion";
import type { MenuSectionId } from "./MenuSectionPreview";

interface RailNavIconProps {
  section: MenuSectionId;
  active: boolean;
  recreateKey: number;
}

const DRAW_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * High-level custom geometric SVG icons for the docked left icon rail.
 * Every hover increments `recreateKey`, causing the vector strokes & elements
 * to cleanly recreate/redraw themselves with spring micro-animations.
 */
export function RailNavIcon({
  section,
  active,
  recreateKey,
}: RailNavIconProps) {
  const animKey = `${section}-${recreateKey}`;

  // 01. HOME — Architectural Portal & Roof
  if (section === "home") {
    return (
      <motion.svg
        key={animKey}
        viewBox="0 0 24 24"
        fill="none"
        className="h-[22px] w-[22px]"
        initial={recreateKey > 0 ? { scale: 0.82, rotate: -8 } : false}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 20 }}
        aria-hidden="true"
      >
        <motion.path
          d="M3.5 10.8L12 3.8L20.5 10.8"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.42, ease: DRAW_EASE }}
        />
        <motion.path
          d="M5.8 9.6V19.2C5.8 19.9 6.3 20.4 7 20.4H17C17.7 20.4 18.2 19.9 18.2 19.2V9.6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.48, delay: 0.08, ease: DRAW_EASE }}
        />
        <motion.path
          d="M9.8 20.4V14.4C9.8 13.5 10.5 12.8 11.4 12.8H12.6C13.5 12.8 14.2 13.5 14.2 14.4V20.4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill={active ? "currentColor" : "none"}
          fillOpacity={active ? 0.22 : 0}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.36, delay: 0.2, ease: DRAW_EASE }}
        />
      </motion.svg>
    );
  }

  // 02. ABOUT — Expressive Geometric Persona / Bot-Head Crest
  if (section === "about") {
    return (
      <motion.svg
        key={animKey}
        viewBox="0 0 24 24"
        fill="none"
        className="h-[22px] w-[22px]"
        initial={recreateKey > 0 ? { scale: 0.8, y: 2 } : false}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 18 }}
        aria-hidden="true"
      >
        {/* Outer head contour */}
        <motion.rect
          x="5.2"
          y="6.2"
          width="13.6"
          height="11.6"
          rx="4.4"
          stroke="currentColor"
          strokeWidth="1.9"
          fill={active ? "currentColor" : "none"}
          fillOpacity={active ? 0.16 : 0}
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.48, ease: DRAW_EASE }}
        />
        {/* Side ear tabs */}
        <motion.path
          d="M3.2 11V13M20.8 11V13"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.28, delay: 0.18, ease: DRAW_EASE }}
        />
        {/* Eyes with crisp pop/blink recreate */}
        <motion.circle
          cx="9.8"
          cy="12"
          r="1.35"
          fill="currentColor"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.35, 1] }}
          transition={{ duration: 0.34, delay: 0.22 }}
        />
        <motion.circle
          cx="14.2"
          cy="12"
          r="1.35"
          fill="currentColor"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.35, 1] }}
          transition={{ duration: 0.34, delay: 0.28 }}
        />
      </motion.svg>
    );
  }

  // 03. EXPERIENCE — Precision Key / Milestone Crest
  if (section === "experience") {
    return (
      <motion.svg
        key={animKey}
        viewBox="0 0 24 24"
        fill="none"
        className="h-[22px] w-[22px]"
        initial={recreateKey > 0 ? { rotate: -28, scale: 0.82 } : false}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 18 }}
        aria-hidden="true"
      >
        {/* Briefcase body */}
        <motion.rect
          x="3.4"
          y="7.6"
          width="17.2"
          height="12.2"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.85"
          fill={active ? "currentColor" : "none"}
          fillOpacity={active ? 0.16 : 0}
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.46, ease: DRAW_EASE }}
        />
        {/* Top arch handle */}
        <motion.path
          d="M8.8 7.6V5.8C8.8 4.8 9.6 4 10.6 4H13.4C14.4 4 15.2 4.8 15.2 5.8V7.6"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.34, delay: 0.12, ease: DRAW_EASE }}
        />
        {/* Center clasp line */}
        <motion.path
          d="M3.6 13H9.5M14.5 13H20.4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.32, delay: 0.22, ease: DRAW_EASE }}
        />
        <motion.circle
          cx="12"
          cy="13"
          r="1.4"
          fill="currentColor"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.28, type: "spring", stiffness: 500, damping: 16 }}
        />
      </motion.svg>
    );
  }

  // 04. PROJECTS — 4-Circle Geometric Matrix (Inspired by Reference Bottom Icon)
  if (section === "projects") {
    return (
      <motion.svg
        key={animKey}
        viewBox="0 0 24 24"
        fill="none"
        className="h-[22px] w-[22px]"
        initial={recreateKey > 0 ? { rotate: -90, scale: 0.78 } : false}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 20 }}
        aria-hidden="true"
      >
        {[
          { cx: 8, cy: 8, delay: 0 },
          { cx: 16, cy: 8, delay: 0.06 },
          { cx: 8, cy: 16, delay: 0.12 },
          { cx: 16, cy: 16, delay: 0.18 },
        ].map((dot, idx) => (
          <motion.circle
            key={idx}
            cx={dot.cx}
            cy={dot.cy}
            r="3.1"
            stroke="currentColor"
            strokeWidth="1.85"
            fill={active && (idx === 0 || idx === 3) ? "currentColor" : "none"}
            fillOpacity={active ? 0.26 : 0}
            initial={{ pathLength: 0, scale: 0.4, opacity: 0.2 }}
            animate={{ pathLength: 1, scale: 1, opacity: 1 }}
            transition={{
              duration: 0.36,
              delay: dot.delay,
              ease: DRAW_EASE,
            }}
          />
        ))}
      </motion.svg>
    );
  }

  // 05. SKILLS — Rounded Frame with Animated Signal Bars (Inspired by Reference Middle Icons)
  if (section === "skills") {
    return (
      <motion.svg
        key={animKey}
        viewBox="0 0 24 24"
        fill="none"
        className="h-[22px] w-[22px]"
        initial={recreateKey > 0 ? { scale: 0.84 } : false}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 380, damping: 20 }}
        aria-hidden="true"
      >
        <motion.rect
          x="3.6"
          y="3.6"
          width="16.8"
          height="16.8"
          rx="4.4"
          stroke="currentColor"
          strokeWidth="1.85"
          fill={active ? "currentColor" : "none"}
          fillOpacity={active ? 0.14 : 0}
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.46, ease: DRAW_EASE }}
        />
        <motion.path
          d="M8.2 16V12.2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.26, delay: 0.12, ease: DRAW_EASE }}
        />
        <motion.path
          d="M12 16V8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.3, delay: 0.2, ease: DRAW_EASE }}
        />
        <motion.path
          d="M15.8 16V10.4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.28, delay: 0.28, ease: DRAW_EASE }}
        />
      </motion.svg>
    );
  }

  // 06. CONTACT — Rounded Signal Pulse / Direct Message Frame
  return (
    <motion.svg
      key={animKey}
      viewBox="0 0 24 24"
      fill="none"
      className="h-[22px] w-[22px]"
      initial={recreateKey > 0 ? { scale: 0.82, x: -2, y: 2 } : false}
      animate={{ scale: 1, x: 0, y: 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 20 }}
      aria-hidden="true"
    >
      <motion.rect
        x="3.6"
        y="3.6"
        width="16.8"
        height="16.8"
        rx="4.4"
        stroke="currentColor"
        strokeWidth="1.85"
        fill={active ? "currentColor" : "none"}
        fillOpacity={active ? 0.14 : 0}
        initial={{ pathLength: 0, opacity: 0.2 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: DRAW_EASE }}
      />
      <motion.path
        d="M7.4 13.8L10.3 10.6L12.7 12.8L16.6 8.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.42, delay: 0.18, ease: DRAW_EASE }}
      />
      <motion.circle
        cx="16.6"
        cy="8.8"
        r="1.35"
        fill="currentColor"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.36, type: "spring", stiffness: 460, damping: 16 }}
      />
    </motion.svg>
  );
}
