import {
  AlertCircle,
  BellRing,
  KeyRound,
  Layers,
  Workflow,
  Network,
  Eye,
  MessagesSquare,
  GitMerge,
  ShieldCheck,
  ArrowRight,
  MessageCircle,
  Mail,
  Calendar,
  Phone,
  Users,
  Bell,
} from "lucide-react";
import loqoraFlow from "@/assets/loqora-flow.png";
import type { LucideIcon } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

const FRAGMENTED_ICONS: LucideIcon[] = [Workflow, Layers, KeyRound, BellRing, AlertCircle];
const CONNECTED_ICONS: LucideIcon[] = [Network, GitMerge, MessagesSquare, Eye, ShieldCheck];

function FragmentedVisual() {
  // Cinematic fragmented ecosystem — each system floats independently inside
  // its own colored neon aura. No connectors, no coordination.
  type N = {
    Icon: LucideIcon;
    x: number;
    y: number;
    color: string;
    delay: number;
    dur: number;
  };
  const nodes: (N & { amp: number })[] = [
    { Icon: MessageCircle, x: 22, y: 30, color: "#a855f7", delay: 0.0, dur: 6.4, amp: 6 },
    { Icon: Calendar,      x: 50, y: 20, color: "#b6ff3c", delay: 0.8, dur: 7.2, amp: 5 },
    { Icon: Phone,         x: 80, y: 32, color: "#22d3ee", delay: 1.6, dur: 6.8, amp: 7 },
    { Icon: Mail,          x: 22, y: 74, color: "#34d399", delay: 0.4, dur: 7.0, amp: 5 },
    { Icon: Users,         x: 50, y: 82, color: "#3b82f6", delay: 1.2, dur: 7.6, amp: 6 },
    { Icon: Bell,          x: 80, y: 72, color: "#ec4899", delay: 2.0, dur: 6.6, amp: 8 },
  ];


  const hues = ["#a855f7", "#22d3ee", "#b6ff3c", "#ec4899", "#3b82f6"];
  const particles = Array.from({ length: 28 }).map((_, i) => {
    const r = (n: number) => (Math.sin(i * 9.13 + n) + 1) / 2;
    return {
      x: r(1) * 100,
      y: r(2) * 100,
      s: 0.4 + r(3) * 1.0,
      o: 0.15 + r(4) * 0.4,
      hue: hues[i % hues.length],
      delay: r(5) * 4,
      dur: 3 + r(6) * 3,
    };
  });

  return (
    <div className="relative h-36 md:h-48 w-full overflow-hidden">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        {particles.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.s * 0.35}
            fill={p.hue}
            opacity={p.o}
            vectorEffect="non-scaling-stroke"
          >
            <animate
              attributeName="opacity"
              values={`0;${p.o};0`}
              dur={`${p.dur}s`}
              begin={`${p.delay}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="cy"
              values={`${p.y};${p.y - 0.6};${p.y}`}
              dur={`${p.dur * 2}s`}
              begin={`${p.delay}s`}
              repeatCount="indefinite"
            />
          </circle>

        ))}
      </svg>

      {nodes.map(({ Icon, x, y, color, delay, dur, amp }, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            transform: "translate(-50%, -50%)",
            animation: `nat-float-${i} ${dur}s ease-in-out ${delay}s infinite`,
            ["--nat-amp" as never]: `${amp}px`,
          }}
        >

          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: 72,
              height: 72,
              background: `radial-gradient(circle, ${color}33 0%, ${color}10 45%, transparent 70%)`,
              filter: "blur(2px)",
            }}
          />
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: 44,
              height: 44,
              border: `1px solid ${color}`,
              boxShadow: `0 0 12px ${color}aa, inset 0 0 8px ${color}55`,
              opacity: 0.85,
            }}
          />
          <span
            className="relative inline-flex size-9 items-center justify-center rounded-full"
            style={{
              background:
                "radial-gradient(circle at 50% 40%, rgba(20,30,55,0.85), rgba(6,12,28,0.95))",
              color,
            }}
          >
            <Icon className="size-[15px]" strokeWidth={1.6} />
          </span>
        </div>
      ))}

      <style>{`
        ${nodes.map((n, i) => `
          @keyframes nat-float-${i} {
            0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
            50%      { transform: translate(-50%, -50%) translateY(-${n.amp}px); }
          }
        `).join("")}
        @keyframes nat-particle-drift {
          0%, 100% { transform: translateY(0px); }
          50%      { transform: translateY(-2px); }
        }
      `}</style>

    </div>
  );
}

function ConnectedVisual() {
  // Premium holographic operational hub: layered elevated disc with the LOQORA®
  // flow symbol embedded into the core, surrounded by satellite system icons
  // wired via thin neon right-angle traces with traveling light pulses.
  const NEON = "#b8ff5a";
  const NEON_SOFT = "#d6ff8a";
  type N = { Icon: LucideIcon; x: number; y: number; path: string };
  const nodes: N[] = [
    { Icon: Mail,          x: 50, y: 12, path: "M 50 16 L 50 36" },
    { Icon: Calendar,      x: 86, y: 26, path: "M 80 28 L 64 28 L 64 42" },
    { Icon: Phone,         x: 86, y: 74, path: "M 80 72 L 64 72 L 64 58" },
    { Icon: Users,         x: 50, y: 88, path: "M 50 84 L 50 64" },
    { Icon: Bell,          x: 14, y: 74, path: "M 20 72 L 36 72 L 36 58" },
    { Icon: MessageCircle, x: 14, y: 26, path: "M 20 28 L 36 28 L 36 42" },
  ];

  return (
    <div className="relative h-36 md:h-48 w-full">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden
      >
        <defs>
          <radialGradient id="nat-hub-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={NEON} stopOpacity="0.45" />
            <stop offset="50%" stopColor={NEON} stopOpacity="0.10" />
            <stop offset="100%" stopColor={NEON} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="nat-platform" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#1a3a52" />
            <stop offset="55%" stopColor="#0a1d30" />
            <stop offset="100%" stopColor="#04101e" />
          </radialGradient>
          <linearGradient id="nat-trace" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={NEON} stopOpacity="0.12" />
            <stop offset="50%" stopColor={NEON} stopOpacity="0.85" />
            <stop offset="100%" stopColor={NEON} stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {/* Atmospheric hub glow */}
        <circle cx="50" cy="50" r="26" fill="url(#nat-hub-glow)" />

        {/* Elevated holographic platform — perspective ellipses */}
        <ellipse cx="50" cy="56" rx="22" ry="6" fill="none"
          stroke={NEON} strokeOpacity="0.12" strokeWidth="0.35"
          strokeDasharray="0.6 1.4" vectorEffect="non-scaling-stroke" />
        <ellipse cx="50" cy="54" rx="18" ry="5" fill="none"
          stroke={NEON} strokeOpacity="0.22" strokeWidth="0.4"
          vectorEffect="non-scaling-stroke" />
        <ellipse cx="50" cy="52" rx="14" ry="3.8" fill="url(#nat-platform)"
          stroke={NEON} strokeOpacity="0.55" strokeWidth="0.5"
          vectorEffect="non-scaling-stroke" />
        <ellipse cx="50" cy="50.5" rx="10.5" ry="2.8" fill="none"
          stroke={NEON_SOFT} strokeOpacity="0.45" strokeWidth="0.35"
          vectorEffect="non-scaling-stroke" />

        {/* Connector traces + endpoint dots + traveling pulses */}
        {nodes.map((n, i) => {
          const parts = n.path.split(" ");
          return (
            <g key={i}>
              <path d={n.path} fill="none" stroke="url(#nat-trace)"
                strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round"
                vectorEffect="non-scaling-stroke" />
              <circle cx={parts[1]} cy={parts[2]} r="0.7" fill={NEON} />
              <circle r="0.95" fill={NEON}>
                <animateMotion dur="3.2s" begin={`${i * 0.5}s`}
                  repeatCount="indefinite" path={n.path} />
                <animate attributeName="opacity"
                  values="0;1;1;0" dur="3.2s"
                  begin={`${i * 0.5}s`} repeatCount="indefinite" />
              </circle>
            </g>
          );
        })}
      </svg>

      {/* Central LOQORA® flow symbol — embedded into platform core */}
      <span
        className="absolute inline-flex items-center justify-center"
        style={{
          left: "50%", top: "50%",
          width: 28, height: 28,
          transform: "translate(-50%, -58%)",
          filter: `drop-shadow(0 0 6px ${NEON}aa) drop-shadow(0 0 12px ${NEON}66)`,
          animation: "nat-core-pulse 3.6s ease-in-out infinite",
        }}
      >
        <span
          aria-hidden
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            backgroundColor: NEON_SOFT,
            WebkitMaskImage: `url(${loqoraFlow})`,
            maskImage: `url(${loqoraFlow})`,
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
            WebkitMaskSize: "contain",
            maskSize: "contain",
          }}
        />
      </span>

      {/* Satellite system nodes */}
      {nodes.map(({ Icon, x, y }, i) => (
        <span
          key={i}
          className="absolute inline-flex size-9 items-center justify-center rounded-full backdrop-blur-sm"
          style={{
            left: `${x}%`, top: `${y}%`,
            transform: "translate(-50%, -50%)",
            background:
              "linear-gradient(180deg, rgba(18,30,52,0.85), rgba(6,14,28,0.9))",
            border: `1px solid ${NEON}40`,
            boxShadow: `0 0 10px ${NEON}22, inset 0 1px 0 #ffffff10`,
            color: NEON,
            animation: `nat-satellite-float ${5.4 + (i % 3) * 0.6}s ease-in-out ${i * 0.35}s infinite`,
          }}
        >
          <Icon className="size-[13px]" strokeWidth={1.6} />
        </span>
      ))}

      <style>{`
        @keyframes nat-core-pulse {
          0%, 100% {
            transform: translate(-50%, -58%) scale(1);
            filter: drop-shadow(0 0 6px ${NEON}aa) drop-shadow(0 0 12px ${NEON}66);
          }
          50% {
            transform: translate(-50%, -58%) scale(1.06);
            filter: drop-shadow(0 0 9px ${NEON}cc) drop-shadow(0 0 18px ${NEON}88);
          }
        }
        @keyframes nat-satellite-float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
          50%      { transform: translate(-50%, -50%) translateY(-3px); }
        }
      `}</style>
    </div>
  );
}


export function NotAnotherTool() {
  const { t } = useTranslation();
  const fragmentedLabels = t("notAnother.left.items", { returnObjects: true }) as string[];
  const connectedLabels = t("notAnother.right.items", { returnObjects: true }) as string[];
  const fragmented = fragmentedLabels.map((label, i) => ({ label, Icon: FRAGMENTED_ICONS[i] ?? Workflow }));
  const connected = connectedLabels.map((label, i) => ({ label, Icon: CONNECTED_ICONS[i] ?? Network }));

  useEffect(() => {
    const el = document.querySelector(".destination-card");
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("is-destination-active");
          } else {
            el.classList.remove("is-destination-active");
          }
        });
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="not-another-tool"
      className="relative py-10 md:py-24 section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[60%] h-[55%] bg-primary/[0.03] blur-[220px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("notAnother.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            <span>
              LOQ<span style={{ color: "#A8E63A" }}>O</span>RA<sup className="text-[0.55em] ml-[0.05em] font-normal align-super">®</sup>
            </span>{" "}
            {t("notAnother.titleSuffix")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("notAnother.description")}
          </p>
        </div>

        {/* Comparison */}
        <div id="comparison-grid" className="mt-8 md:mt-14 grid lg:grid-cols-[1fr_auto_1fr] gap-4 md:gap-5 items-stretch">
          {/* Left — Fragmented */}
          <article className="relative glass-card rounded-2xl p-5 md:p-7 border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
                {t("notAnother.left.eyebrow")}
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/50">
                {t("notAnother.left.today")}
              </span>
            </div>
            <h3 className="mt-3 text-[1.15rem] font-semibold tracking-[-0.01em] text-foreground/90">
              {t("notAnother.left.title")}
            </h3>
            <div className="mt-4 md:mt-5">
              <FragmentedVisual />
            </div>
            <ul className="mt-4 md:mt-5 space-y-2">
              {fragmented.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-2.5 rounded-md border border-white/[0.04] bg-white/[0.015] px-3 py-2 text-[12px] text-muted-foreground/80"
                >
                  <Icon className="size-3.5 text-muted-foreground/55" />
                  {label}
                </li>
              ))}
            </ul>
          </article>

          {/* Center — transition */}
          <div className="hidden lg:flex flex-col items-center justify-center px-2">
            <div className="h-24 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
            <div
              className="my-4 inline-flex size-10 items-center justify-center rounded-full border border-primary/30 bg-primary/[0.08] text-primary"
              style={{
                animation: "nat-arrow-pulse 2.8s ease-in-out infinite",
              }}
            >
              <ArrowRight
                className="size-4"
                style={{ animation: "nat-arrow-nudge 2.8s ease-in-out infinite" }}
              />
            </div>
            <div className="h-24 w-px bg-gradient-to-b from-primary/40 via-transparent to-transparent" />
            <span className="mt-3 text-[10px] uppercase tracking-[0.22em] text-primary/85 whitespace-nowrap">
              {t("notAnother.transition")}
            </span>
            <style>{`
              @keyframes nat-arrow-pulse {
                0%, 100% { box-shadow: 0 0 0 0 rgba(168, 230, 58, 0.18); }
                50%      { box-shadow: 0 0 22px 4px rgba(168, 230, 58, 0.22); }
              }
              @keyframes nat-arrow-nudge {
                0%, 100% { transform: translateX(0); }
                50%      { transform: translateX(2px); }
              }
            `}</style>
          </div>


          {/* Right — LOQORA® */}
          <article className="destination-card relative rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/[0.06] via-white/[0.02] to-transparent p-5 md:p-7 overflow-hidden transition-all duration-[1200ms] ease-out">
            <div
              className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
              aria-hidden
            />
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-primary/85">
                {t("notAnother.right.eyebrow")}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
                <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
                {t("notAnother.right.synced")}
              </span>
            </div>
            <h3 className="mt-3 text-[1.15rem] font-semibold tracking-[-0.01em] text-foreground/95">
              {t("notAnother.right.title")}
            </h3>
            <div className="mt-4 md:mt-5">
              <ConnectedVisual />
            </div>
            <ul className="mt-4 md:mt-5 space-y-2">
              {connected.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-2.5 rounded-md border border-white/[0.05] bg-white/[0.025] px-3 py-2 text-[12px] text-foreground/85"
                >
                  <Icon className="size-3.5 text-primary/85" />
                  {label}
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Bottom statement */}
        <div className="mt-10 md:mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.03] to-transparent px-6 md:px-12 py-7 md:py-12">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            aria-hidden
          />
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="max-w-3xl text-[18px] md:text-[20px] leading-[1.5] tracking-[-0.012em] text-foreground/90">
              {t("notAnother.bottom")}
            </p>
            <div className="hidden md:flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-primary/85">
              <span className="h-px w-10 bg-primary/40" />
              {t("notAnother.bottomLabel")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
