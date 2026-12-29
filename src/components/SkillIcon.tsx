"use client";

import {
  Activity,
  Bot,
  Boxes,
  Brain,
  Braces,
  Cloud,
  Cpu,
  Database,
  Gauge,
  Globe,
  HardDrive,
  Layers,
  Mic,
  Network,
  Radio,
  Server,
  Shield,
  Sparkles,
  Table2,
  Workflow,
  Zap,
} from "lucide-react";

interface SkillIconProps {
  name: string;
  className?: string;
}

export interface SkillBadgeTheme {
  bg: string;
  fg: string;
}

/**
 * Brand-authentic background & foreground colors for circular skill icon avatars.
 */
export function getSkillBadgeTheme(name: string): SkillBadgeTheme {
  const key = name.toLowerCase();

  if (key.includes("angular material")) return { bg: "#C3002F", fg: "#FFFFFF" };
  if (key.includes("angular")) return { bg: "#DD0031", fg: "#FFFFFF" };
  if (key.includes("react")) return { bg: "#20232A", fg: "#61DAFB" };
  if (key.includes("next")) return { bg: "#111111", fg: "#FFFFFF" };
  if (key.includes("typescript")) return { bg: "#3178C6", fg: "#FFFFFF" };
  if (key.includes("tailwind")) return { bg: "#0EA5E9", fg: "#FFFFFF" };
  if (key.includes("bootstrap")) return { bg: "#7952B3", fg: "#FFFFFF" };
  if (key.includes("sass") || key.includes("scss")) return { bg: "#CC6699", fg: "#FFFFFF" };
  if (key.includes("devextreme")) return { bg: "#F05B41", fg: "#FFFFFF" };
  if (key.includes("primeng")) return { bg: "#B91C1C", fg: "#FFFFFF" };
  if (key.includes("rxjs")) return { bg: "#B7178C", fg: "#FFFFFF" };
  if (key.includes("lenis")) return { bg: "#18181B", fg: "#FF98A2" };
  if (key.includes("gsap")) return { bg: "#0AE448", fg: "#0D0D0D" };
  if (key.includes("three") || key.includes("fiber")) return { bg: "#111827", fg: "#FFFFFF" };
  if (key.includes("mapbox")) return { bg: "#2B59FF", fg: "#FFFFFF" };
  if (key.includes("ionic")) return { bg: "#3880FF", fg: "#FFFFFF" };
  if (key.includes("stripe")) return { bg: "#635BFF", fg: "#FFFFFF" };
  if (key.includes("nest")) return { bg: "#E0234E", fg: "#FFFFFF" };
  if (key.includes("node")) return { bg: "#339933", fg: "#FFFFFF" };
  if (key.includes("express")) return { bg: "#262626", fg: "#FFFFFF" };
  if (key.includes("sails")) return { bg: "#14ACC2", fg: "#FFFFFF" };
  if (key.includes("kafka")) return { bg: "#1F2937", fg: "#FFFFFF" };
  if (key.includes("mongo")) return { bg: "#00684A", fg: "#00ED64" };
  if (key.includes("redis")) return { bg: "#D82C20", fg: "#FFFFFF" };
  if (key.includes("prisma")) return { bg: "#1B222D", fg: "#5A67D8" };
  if (key.includes("docker")) return { bg: "#2496ED", fg: "#FFFFFF" };
  if (key.includes("github")) return { bg: "#181717", fg: "#FFFFFF" };
  if (key.includes("nginx")) return { bg: "#009639", fg: "#FFFFFF" };
  if (key.includes("aws")) return { bg: "#232F3E", fg: "#FF9900" };
  if (key.includes("pm2")) return { bg: "#2B037A", fg: "#FFFFFF" };
  if (key.includes("load balancer")) return { bg: "#0F766E", fg: "#FFFFFF" };
  if (key.includes("n8n")) return { bg: "#EA4B71", fg: "#FFFFFF" };
  if (key.includes("hugging")) return { bg: "#FFD21E", fg: "#0D0D0D" };
  if (key.includes("websocket")) return { bg: "#0F766E", fg: "#FFFFFF" };
  if (key.includes("rest")) return { bg: "#334155", fg: "#FFFFFF" };
  if (key.includes("ai agent") || key.includes("nlp") || key.includes("rag") || key.includes("voice")) {
    return { bg: "#18181B", fg: "#F59E0B" };
  }

  return { bg: "#1E1E1E", fg: "#FFFFFF" };
}

/**
 * Crisp 16x16 inline brand SVGs & technical icons for every skill badge.
 * Zero external CDN dependencies — instant rendering & exact theme integration.
 */
export function SkillIcon({
  name,
  className = "h-4 w-4 shrink-0 text-[#DC4C3A]",
}: SkillIconProps) {
  const key = name.toLowerCase();

  // Angular Shield + A
  if (key.includes("angular material")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 2L3 5.2L4.4 17L12 22L19.6 17L21 5.2L12 2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M7.5 16L12 6.5L16.5 16M9.3 13H14.7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes("angular")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 2L3 5.2L4.4 17L12 22L19.6 17L21 5.2L12 2Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8 16.2L12 6.8L16 16.2M9.5 13.2H14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // React / React Native Atom
  if (key.includes("react")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  // Next.js N-Circle
  if (key.includes("next")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
        <path d="M8.5 16.5V7.8L16.8 18.2M15.5 7.8V12.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // TypeScript TS
  if (key.includes("typescript")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M6.8 10.5H11.6M9.2 10.5V17.2M16.9 11.4C16.3 10.8 15.5 10.5 14.7 10.5C13.6 10.5 12.8 11.1 12.8 12.1C12.8 13.1 13.6 13.5 14.8 13.9C16 14.3 17 14.8 17 15.9C17 16.9 16.1 17.5 14.9 17.5C13.9 17.5 13.1 17.1 12.5 16.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Stripe S
  if (key.includes("stripe")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M16.4 8.6C15.5 7.6 14.1 7 12.4 7C10.1 7 8.4 8.2 8.4 10C8.4 12.1 10.6 12.6 12.6 13.2C14.7 13.8 16.2 14.5 16.2 16.4C16.2 18.3 14.4 19.6 11.9 19.6C10.1 19.6 8.5 18.9 7.5 17.8"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // RxJS Reactive Swirl
  if (key.includes("rxjs")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M18.5 15.2C17.2 18 14.4 19.8 11.2 19.5C7 19.1 4 15.5 4.3 11.4C4.6 7.4 8.1 4.4 12.2 4.6C15.6 4.8 18.3 7.3 18.7 10.6C19 13.1 17.1 15.1 14.7 15C12.7 14.9 11.2 13.3 11.4 11.3C11.5 9.9 12.8 8.9 14.1 9.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // SASS S-Curve
  if (key.includes("sass") || key.includes("scss")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M18 7.5C17 5.6 14.2 4.8 11.3 5.7C8.2 6.7 6.3 9.2 7.2 11.4C8.1 13.5 11.8 13.6 13.2 15.3C14.3 16.6 13.4 18.8 10.8 19.2C8.7 19.5 6.8 18.6 6.2 17.2"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Tailwind CSS Twin Waves
  if (key.includes("tailwind")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M6.5 10.5C7.3 7.5 9.1 6 12 6C15.5 6 16.2 8.6 18 9C19.2 9.3 20.2 8.8 21 7.6C20.2 10.6 18.4 12.1 15.5 12.1C12 12.1 11.3 9.5 9.5 9.1C8.3 8.8 7.3 9.3 6.5 10.5ZM3 16.5C3.8 13.5 5.6 12 8.5 12C12 12 12.7 14.6 14.5 15C15.7 15.3 16.7 14.8 17.5 13.6C16.7 16.6 14.9 18.1 12 18.1C8.5 18.1 7.8 15.5 6 15.1C4.8 14.8 3.8 15.3 3 16.5Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  // Bootstrap Crest
  if (key.includes("bootstrap")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="4" stroke="currentColor" strokeWidth="1.7" />
        <path d="M9 8H13C14.4 8 15.2 8.7 15.2 9.9C15.2 10.9 14.6 11.6 13.6 11.8C14.9 12 15.6 12.8 15.6 14C15.6 15.3 14.6 16 13.1 16H9V8ZM9 11.8H12.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // DevExtreme Grid
  if (key.includes("devextreme")) {
    return <Table2 className={className} />;
  }

  // PrimeNG Shield
  if (key.includes("primeng")) {
    return <Shield className={className} />;
  }

  // Lenis Smooth Scroll Wave
  if (key.includes("lenis")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M3 14C6 8 10 8 12 12C14 16 18 16 21 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M3 18C6 12 10 12 12 16C14 20 18 20 21 14" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // GSAP Motion Bolt
  if (key.includes("gsap")) {
    return <Zap className={className} />;
  }

  // Three.js / Fiber.js 3D Triangle Mesh
  if (key.includes("three") || key.includes("fiber")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M4 19L12 4L20 19H4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M8 11.5H16L12 19L8 11.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    );
  }

  // Mapbox Compass / Pin Star
  if (key.includes("mapbox")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.7" />
        <path d="M12 6.8L13.5 10.5L17.2 12L13.5 13.5L12 17.2L10.5 13.5L6.8 12L10.5 10.5L12 6.8Z" fill="currentColor" />
      </svg>
    );
  }

  // Ionic Orbit Ring + Core Dot
  if (key.includes("ionic")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="12" cy="12" r="3.6" fill="currentColor" />
        <circle cx="18.2" cy="6.2" r="2" fill="currentColor" />
      </svg>
    );
  }

  // Node.js Hexagon
  if (key.includes("node.js cluster")) {
    return <Cpu className={className} />;
  }

  if (key.includes("node")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9.2 14.5V9.5L14.8 14.5V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // NestJS Crest
  if (key.includes("nest")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M5 17C5 10 9 5 15.5 5C18.5 5 20 6.5 20 8.5C20 11 17.5 12 15 12C12 12 10.5 13.5 10.5 16C10.5 18.2 12.2 19.5 14.8 19.5C17.2 19.5 19 18.2 19.5 16.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="10.5" cy="9" r="1.2" fill="currentColor" />
      </svg>
    );
  }

  // Express.js
  if (key.includes("express")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M3.5 12H10.5M3.5 7.5H10.5M3.5 16.5H10.5M13.5 8L20.5 16M20.5 8L13.5 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  // Sails.js Sail
  if (key.includes("sails")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M4 19C6.5 13 9 8.5 12.5 4V19H4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M15.5 9.5C17.5 12.5 19 15.5 20 19H15.5V9.5Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }

  // Apache Kafka Connected Nodes
  if (key.includes("kafka")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="8" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="17" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="17" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="17" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <path d="M10.4 10.6L15 7.4M10.6 12H14.8M10.4 13.4L15 16.6" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  // MongoDB Leaf
  if (key.includes("mongo")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 2.5C12 2.5 17.5 7.2 17.5 13C17.5 16.8 14.8 19.3 12 20.5C9.2 19.3 6.5 16.8 6.5 13C6.5 7.2 12 2.5 12 2.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M12 7.5V22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // Redis Stacked Diamonds
  if (key.includes("redis")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 4L21 8.2L12 12.4L3 8.2L12 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M3 12.2L12 16.4L21 12.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 16.2L12 20.4L21 16.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Prisma Prism Triangle
  if (key.includes("prisma")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M11.4 3L4.5 15.8L9.8 21L19.5 17.5L11.4 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M11.4 3L9.8 21" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }

  // Docker Whale & Containers
  if (key.includes("docker")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="5" y="9" width="3" height="2.6" stroke="currentColor" strokeWidth="1.3" />
        <rect x="9" y="9" width="3" height="2.6" stroke="currentColor" strokeWidth="1.3" />
        <rect x="13" y="9" width="3" height="2.6" stroke="currentColor" strokeWidth="1.3" />
        <rect x="9" y="5.5" width="3" height="2.6" stroke="currentColor" strokeWidth="1.3" />
        <path d="M2.5 13H18.5C19.5 13 20.5 12.4 21.5 11.4C21.2 15.8 18 19 11.8 19C6.2 19 3 16.5 2.5 13Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }

  // GitHub Actions
  if (key.includes("github")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
        <path d="M10 8.5L16 12L10 15.5V8.5Z" fill="currentColor" />
      </svg>
    );
  }

  // Nginx Geometric N
  if (key.includes("nginx")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M8.5 15.5V8.5L15.5 15.5V8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // AWS EC2 / S3
  if (key.includes("aws s3")) {
    return <HardDrive className={className} />;
  }
  if (key.includes("aws")) {
    return <Cloud className={className} />;
  }

  // PM2 Process Monitor
  if (key.includes("pm2")) {
    return <Activity className={className} />;
  }

  // Load Balancer
  if (key.includes("load balancer")) {
    return <Network className={className} />;
  }

  // n8n Workflow
  if (key.includes("n8n")) {
    return <Workflow className={className} />;
  }

  // Hugging Face
  if (key.includes("hugging")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="8.8" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="9.2" cy="10.2" r="1.2" fill="currentColor" />
        <circle cx="14.8" cy="10.2" r="1.2" fill="currentColor" />
        <path d="M8.5 14.2C9.5 15.8 14.5 15.8 15.5 14.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // Voice-to-Cart
  if (key.includes("voice")) {
    return <Mic className={className} />;
  }

  // AI Agents
  if (key.includes("ai agent")) {
    return <Bot className={className} />;
  }

  // NLP
  if (key.includes("nlp")) {
    return <Brain className={className} />;
  }

  // RAG Systems
  if (key.includes("rag")) {
    return <Layers className={className} />;
  }

  // Code Generation
  if (key.includes("code gen")) {
    return <Braces className={className} />;
  }

  // WebSockets
  if (key.includes("websocket")) {
    return <Radio className={className} />;
  }

  // RESTful APIs
  if (key.includes("rest")) {
    return <Globe className={className} />;
  }

  // Indexing / Caching / Database fallbacks
  if (key.includes("index") || key.includes("aggregat")) {
    return <Database className={className} />;
  }
  if (key.includes("cach")) {
    return <Gauge className={className} />;
  }
  if (key.includes("server")) {
    return <Server className={className} />;
  }
  if (key.includes("box") || key.includes("container")) {
    return <Boxes className={className} />;
  }

  return <Sparkles className={className} />;
}
