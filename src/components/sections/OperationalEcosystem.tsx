import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  MessageCircle,
  Calendar,
  Users,
  LayoutGrid,
  Mail,
  Clock,
  Pencil,
  Share2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Node = {
  Icon: LucideIcon;
  title: string;
  subtitle: string;
  x: number;
  y: number;
  anchor:
    | "center-bottom"
    | "center-top"
    | "right-center"
    | "left-center";
  path: string;
};

const NODE_META: Omit<Node, "title" | "subtitle">[] = [
  { Icon: MessageCircle, x: 50, y: 12, anchor: "center-bottom", path: "M 50 20 L 50 36" },
  { Icon: Calendar, x: 18, y: 30, anchor: "right-center", path: "M 26 34 L 39 43" },
  { Icon: Users, x: 82, y: 30, anchor: "left-center", path: "M 74 34 L 61 43" },
  { Icon: LayoutGrid, x: 18, y: 70, anchor: "right-center", path: "M 26 66 L 39 57" },
  { Icon: Mail, x: 82, y: 70, anchor: "left-center", path: "M 74 66 L 61 57" },
  { Icon: Clock, x: 50, y: 88, anchor: "center-top", path: "M 50 80 L 50 64" },
];

export function OperationalEcosystem() {
  const { t } = useTranslation();
  const nodeContent = t("opEcosystem.nodes", { returnObjects: true }) as { title: string; subtitle: string }[];
  const NODES: Node[] = NODE_META.map((m, i) => ({
    ...m,
    title: nodeContent[i]?.title ?? "",
    subtitle: nodeContent[i]?.subtitle ?? "",
  }));
  return (
    <section
      id="operational-ecosystem"
      className="relative py-12 md:py-16 overflow-hidden"
      style={{ background: "#04071a" }}
    >
      {/* Cinematic atmospheric depth */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 45%, rgba(60,100,220,0.18), transparent 65%), radial-gradient(ellipse 50% 35% at 50% 50%, rgba(168,230,58,0.06), transparent 70%), radial-gradient(ellipse at 50% 110%, rgba(0,0,0,0.9), transparent 70%), radial-gradient(ellipse at 50% -10%, rgba(0,0,0,0.6), transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.22] mix-blend-screen"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 18%, rgba(168,230,58,0.55) 0.6px, transparent 1.2px), radial-gradient(circle at 78% 32%, rgba(140,190,255,0.45) 0.6px, transparent 1.2px), radial-gradient(circle at 32% 72%, rgba(168,230,58,0.4) 0.6px, transparent 1.2px), radial-gradient(circle at 88% 82%, rgba(140,190,255,0.35) 0.6px, transparent 1.2px), radial-gradient(circle at 50% 8%, rgba(255,255,255,0.3) 0.5px, transparent 1px), radial-gradient(circle at 22% 92%, rgba(255,255,255,0.22) 0.5px, transparent 1px)",
            backgroundSize:
              "420px 420px, 380px 380px, 520px 520px, 460px 460px, 360px 360px, 500px 500px",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.5) 0 1px, transparent 1px 3px)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        {/* Header */}
        <div className="text-center mx-auto" style={{ maxWidth: "760px" }}>
          <h2 className="text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.025em] text-white">
            {t("opEcosystem.title")}
          </h2>
          <p className="mt-3 text-[15px] md:text-base text-white/55 leading-[1.55] max-w-xl mx-auto">
            {t("opEcosystem.subtitle")}
          </p>
        </div>

        {/* Glass stage */}
        <div className="relative mt-10 mx-auto max-w-4xl">
          <div
            aria-hidden
            className="absolute -inset-10 rounded-[40px] pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 50%, rgba(80,120,255,0.12), transparent 60%)",
              filter: "blur(40px)",
            }}
          />
          <div
            className="relative rounded-[28px] border border-white/[0.06] overflow-hidden"
            style={{
              background:
                "radial-gradient(ellipse 90% 70% at 50% 38%, rgba(20,35,85,0.42) 0%, rgba(6,10,32,0.78) 55%, rgba(2,4,14,0.95) 100%)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.05), inset 0 -60px 100px -20px rgba(0,0,0,0.7), 0 40px 110px -40px rgba(0,0,0,0.95)",
            }}
          >
            <div
              aria-hidden
              className="absolute top-0 left-12 right-12 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.45), transparent)",
              }}
            />

            <div className="relative aspect-[16/11] w-full">
              <HubAndSpoke nodes={NODES} coreSublabel={t("opEcosystem.coreSublabel")} />

              {/* Footer controls */}
              <div className="absolute bottom-4 left-5 text-[11px] uppercase tracking-[0.18em] text-white/35 hover:text-white/60 transition-colors cursor-pointer inline-flex items-center gap-1.5">
                <Pencil className="size-3" strokeWidth={1.6} />
                {t("opEcosystem.edit")}
              </div>
              <button
                type="button"
                aria-label="Share"
                className="absolute bottom-4 right-5 inline-flex size-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/50 hover:text-white/80 hover:border-white/20 transition-colors"
              >
                <Share2 className="size-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function anchorTransform(anchor: Node["anchor"]): string {
  switch (anchor) {
    case "center-bottom":
      return "translate(-50%, -100%)";
    case "center-top":
      return "translate(-50%, 0%)";
    case "right-center":
      return "translate(-100%, -50%)";
    case "left-center":
      return "translate(0%, -50%)";
  }
}

function midpoint(path: string): { x: number; y: number } {
  // path = "M x1 y1 L x2 y2"
  const m = path.match(/M\s+([\d.]+)\s+([\d.]+)\s+L\s+([\d.]+)\s+([\d.]+)/);
  if (!m) return { x: 50, y: 50 };
  const x1 = parseFloat(m[1]), y1 = parseFloat(m[2]);
  const x2 = parseFloat(m[3]), y2 = parseFloat(m[4]);
  return { x: (x1 + x2) / 2, y: (y1 + y2) / 2 };
}

function HubAndSpoke({ nodes: NODES, coreSublabel }: { nodes: Node[]; coreSublabel: string }) {
  return (
    <div className="absolute inset-0">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <radialGradient id="oe-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--primary) / 0.45)" />
            <stop offset="45%" stopColor="hsl(var(--primary) / 0.1)" />
            <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
          </radialGradient>
        </defs>

        {/* Ambient hub glow */}
        <motion.circle
          cx="50"
          cy="50"
          r="28"
          fill="url(#oe-core-glow)"
          animate={{ opacity: [0.55, 0.85, 0.55] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Concentric rings — atmospheric depth */}
        <circle
          cx="50" cy="50" r="22"
          fill="none"
          stroke="hsl(var(--primary) / 0.1)"
          strokeWidth="0.2"
          strokeDasharray="0.4 1"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          cx="50" cy="50" r="17"
          fill="none"
          stroke="hsl(var(--primary) / 0.16)"
          strokeWidth="0.25"
          strokeDasharray="0.5 1.1"
          vectorEffect="non-scaling-stroke"
        />

        {/* Connector lines */}
        {NODES.map((n, i) => {
          const mid = midpoint(n.path);
          return (
            <g key={i}>
              <path
                d={n.path}
                fill="none"
                stroke="hsl(var(--primary) / 0.45)"
                strokeWidth="0.35"
                strokeLinecap="round"
                strokeDasharray="0.9 1.4"
                vectorEffect="non-scaling-stroke"
                opacity="0.85"
              />
              {/* midpoint glowing dot */}
              <circle
                cx={mid.x}
                cy={mid.y}
                r="0.9"
                fill="hsl(var(--primary))"
                style={{
                  filter: "drop-shadow(0 0 1.6px hsl(var(--primary)))",
                }}
              />
            </g>
          );
        })}
      </svg>

      {/* Central LOQORA® core */}
      <motion.div
        className="absolute flex flex-col items-center justify-center rounded-full text-white text-center"
        style={{
          left: "50%",
          top: "50%",
          width: "26%",
          aspectRatio: "1 / 1",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle at 50% 40%, rgba(14,28,60,0.98) 0%, rgba(4,8,22,1) 70%, rgba(2,3,12,1) 100%)",
          boxShadow:
            "0 0 24px hsl(var(--primary) / 0.32), 0 0 60px hsl(var(--primary) / 0.12), inset 0 0 26px rgba(0,0,0,0.75), inset 0 0 8px hsl(var(--primary) / 0.14)",
          border: "1px solid hsl(var(--primary) / 0.55)",
        }}
        animate={{
          boxShadow: [
            "0 0 22px hsl(var(--primary) / 0.28), 0 0 55px hsl(var(--primary) / 0.1), inset 0 0 28px rgba(0,0,0,0.78), inset 0 0 7px hsl(var(--primary) / 0.12)",
            "0 0 32px hsl(var(--primary) / 0.42), 0 0 70px hsl(var(--primary) / 0.16), inset 0 0 24px rgba(0,0,0,0.68), inset 0 0 10px hsl(var(--primary) / 0.18)",
            "0 0 22px hsl(var(--primary) / 0.28), 0 0 55px hsl(var(--primary) / 0.1), inset 0 0 28px rgba(0,0,0,0.78), inset 0 0 7px hsl(var(--primary) / 0.12)",
          ],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span
          className="font-bold tracking-[0.1em] text-[15px] md:text-[18px] leading-none text-white"
        >
          LOQORA®
        </span>
        <span
          className="mt-2 block text-center whitespace-nowrap text-[7px] md:text-[8px] font-semibold uppercase tracking-[0.28em] leading-none"
          style={{ color: "hsl(var(--primary) / 0.85)" }}
        >
          {coreSublabel}
        </span>
      </motion.div>

      {/* Node cards */}
      {NODES.map(({ Icon, title, subtitle, x, y, anchor }, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            transform: anchorTransform(anchor),
          }}
        >
          <div
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 md:px-3.5 md:py-2.5"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,28,58,0.78) 0%, rgba(6,10,28,0.85) 100%)",
              border: "1px solid hsl(var(--primary) / 0.18)",
              boxShadow:
                "0 12px 28px -10px rgba(0,0,0,0.7), 0 0 18px hsl(var(--primary) / 0.06), inset 0 1px 0 rgba(255,255,255,0.04)",
              backdropFilter: "blur(10px)",
              minWidth: "150px",
            }}
          >
            <span
              className="inline-flex size-8 md:size-9 items-center justify-center rounded-lg shrink-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 30%, rgba(20,36,80,0.85) 0%, rgba(4,8,24,0.95) 100%)",
                border: "1px solid hsl(var(--primary) / 0.28)",
              }}
            >
              <Icon
                className="size-[15px] md:size-[16px] text-primary"
                strokeWidth={1.6}
                style={{ filter: "drop-shadow(0 0 3px hsl(var(--primary) / 0.55))" }}
              />
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] md:text-[12px] font-semibold text-white">
                {title}
              </span>
              <span className="text-[9.5px] md:text-[10px] text-white/50 mt-0.5 max-w-[160px]">
                {subtitle}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
