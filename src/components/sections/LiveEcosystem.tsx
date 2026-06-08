import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { SectionHeader } from "./Problem";
import logoIcon from "@/assets/loqora-logo.png";
import {
  MessageCircle,
  Globe,
  CalendarCheck,
  Users,
  Database,
  BellRing,
  Inbox,
  LineChart,
  Activity,
  CheckCircle2,
  ArrowRight,
  Send,
  CalendarSync,
  UserPlus,
  RotateCcw,
} from "lucide-react";

type Node = { key: string; label: string; status: string };
type Event = { type: string; text: string };

const NODE_ICONS: Record<string, any> = {
  whatsapp: MessageCircle,
  web: Globe,
  scheduling: CalendarCheck,
  team: Users,
  crm: Database,
  reminders: BellRing,
  notifications: Inbox,
  analytics: LineChart,
};

const EVENT_ICONS: Record<string, any> = {
  appointment: CalendarCheck,
  reminder: Send,
  visit: CheckCircle2,
  calendar: CalendarSync,
  lead: UserPlus,
  followup: RotateCcw,
};

export function LiveEcosystem() {
  const { t } = useTranslation();
  const core = t("liveEcosystem.core", { returnObjects: true }) as {
    label: string;
    status: string;
  };
  const nodes = t("liveEcosystem.nodes", { returnObjects: true }) as Node[];
  const events = t("liveEcosystem.events", { returnObjects: true }) as Event[];

  // Rotating "latest event" highlight
  const [activeEvent, setActiveEvent] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setActiveEvent((i) => (i + 1) % events.length),
      2600
    );
    return () => clearInterval(id);
  }, [events.length]);

  // Geometry — 8 nodes evenly distributed around the core
  const angles = nodes.map((_, i) => (i / nodes.length) * Math.PI * 2 - Math.PI / 2);

  return (
    <section id="live-ecosystem" className="py-16 md:py-24 relative overflow-hidden">
      {/* Ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/[0.05] blur-[180px] rounded-full" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-xs text-primary font-semibold uppercase [letter-spacing:0.12em]">
            <span
              className="size-1.5 rounded-full bg-[#B8FF6A] shadow-[0_0_6px_rgba(184,255,106,0.55)]"
              aria-hidden
            />
            {t("liveEcosystem.eyebrow")}
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            {t("liveEcosystem.title")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            {t("liveEcosystem.subtitle")}
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-10 items-center">
          {/* Ecosystem visualization */}
          <div className="relative mx-auto w-full max-w-[560px] aspect-square">
            {/* SVG: orbits + connection lines */}
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full"
              aria-hidden
            >
              <defs>
                <radialGradient id="le-core-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="oklch(0.78 0.18 220 / 0.35)" />
                  <stop offset="60%" stopColor="oklch(0.78 0.18 220 / 0.08)" />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>
                <linearGradient id="le-line" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="oklch(0.78 0.18 220 / 0.05)" />
                  <stop offset="50%" stopColor="oklch(0.78 0.18 220 / 0.55)" />
                  <stop offset="100%" stopColor="oklch(0.78 0.18 220 / 0.05)" />
                </linearGradient>
              </defs>

              {/* Core glow */}
              <circle cx="50" cy="50" r="22" fill="url(#le-core-glow)" />

              {/* Concentric orbits */}
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="oklch(1 0 0 / 0.06)"
                strokeWidth="0.2"
              />
              <circle
                cx="50"
                cy="50"
                r="28"
                fill="none"
                stroke="oklch(1 0 0 / 0.04)"
                strokeWidth="0.2"
                strokeDasharray="0.6 1.4"
              />

              {/* Connection lines core → nodes */}
              {angles.map((a, i) => {
                const r = 38;
                const x2 = 50 + Math.cos(a) * r;
                const y2 = 50 + Math.sin(a) * r;
                return (
                  <g key={i}>
                    <line
                      x1="50"
                      y1="50"
                      x2={x2}
                      y2={y2}
                      stroke="url(#le-line)"
                      strokeWidth="0.25"
                    />
                    {/* slow traveling pulse */}
                    <circle r="0.55" fill="oklch(0.85 0.16 215)" opacity="0.9">
                      <animateMotion
                        dur={`${5 + (i % 3)}s`}
                        repeatCount="indefinite"
                        begin={`${i * 0.6}s`}
                        path={`M 50 50 L ${x2} ${y2}`}
                      />
                      <animate
                        attributeName="opacity"
                        values="0;0.9;0"
                        dur={`${5 + (i % 3)}s`}
                        repeatCount="indefinite"
                        begin={`${i * 0.6}s`}
                      />
                    </circle>
                  </g>
                );
              })}
            </svg>

            {/* Node cards */}
            {nodes.map((node, i) => {
              const Icon = NODE_ICONS[node.key] ?? Activity;
              const angle = angles[i];
              const radiusPct = 44; // % of container
              const x = 50 + Math.cos(angle) * radiusPct;
              const y = 50 + Math.sin(angle) * radiusPct;
              return (
                <div
                  key={node.key}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <div className="group flex flex-col items-center gap-1.5">
                    <div className="relative">
                      <div className="size-11 md:size-12 rounded-2xl glass border border-white/10 backdrop-blur-md flex items-center justify-center shadow-[0_4px_20px_-8px_oklch(0_0_0/0.6)] hover:border-primary/35 transition">
                        <Icon className="size-[18px] md:size-5 text-primary" strokeWidth={1.6} />
                      </div>
                      <span className="absolute -top-0.5 -right-0.5 flex size-2">
                        <span
                          className="absolute inset-0 rounded-full bg-primary/50 animate-ping"
                          style={{ animationDelay: `${i * 0.4}s`, animationDuration: "2.4s" }}
                        />
                        <span className="relative size-2 rounded-full bg-primary" />
                      </span>
                    </div>
                    <div className="hidden md:block text-center">
                      <div className="text-[10.5px] font-semibold text-foreground/90 leading-tight max-w-[110px]">
                        {node.label}
                      </div>
                      <div className="text-[9px] text-muted-foreground/70 mt-0.5">
                        {node.status}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Core hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                {/* outer slow pulse */}
                <span
                  className="absolute inset-0 -m-3 rounded-3xl border border-primary/20 animate-[corePulse_4s_ease-in-out_infinite]"
                  aria-hidden
                />
                <div className="relative w-[120px] md:w-[140px] rounded-2xl glass border border-primary/25 bg-gradient-to-b from-primary/[0.10] to-primary/[0.02] backdrop-blur-xl p-3.5 text-center shadow-[0_10px_40px_-10px_oklch(0.55_0.18_220/0.45)]">
                  <div className="relative mx-auto mb-2 inline-flex size-11 items-center justify-center">
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-full blur-xl"
                      style={{ background: "radial-gradient(circle, oklch(0.85 0.18 140 / 0.55) 0%, transparent 70%)" }}
                    />
                    <span
                      aria-hidden
                      className="absolute inset-1 rounded-full blur-md"
                      style={{ background: "radial-gradient(circle, oklch(0.88 0.20 140 / 0.45) 0%, transparent 70%)" }}
                    />
                    <img
                      src={logoIcon}
                      alt="LOQORA®"
                      className="relative size-11 object-contain"
                      style={{ filter: "drop-shadow(0 0 6px oklch(0.85 0.20 140 / 0.7))" }}
                    />
                  </div>
                  <div className="text-[12px] font-semibold tracking-tight text-foreground">
                    {core.label}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 text-[9.5px] text-primary/85">
                    <span className="relative flex size-1.5">
                      <span className="absolute inset-0 rounded-full bg-primary/60 animate-ping" />
                      <span className="relative size-1.5 rounded-full bg-primary" />
                    </span>
                    {core.status}
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile-only labels (nodes hide text on mobile to avoid overlap) */}
          </div>

          {/* Live event feed */}
          <div className="glass-card rounded-2xl p-5 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="inline-flex items-center gap-2">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 rounded-full bg-primary/60 animate-ping" />
                  <span className="relative size-2 rounded-full bg-primary" />
                </span>
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {t("liveEcosystem.feed.title")}
                </span>
              </div>
              <span className="text-[10px] text-muted-foreground/70 inline-flex items-center gap-1">
                <Activity className="size-3" />
                {t("liveEcosystem.feed.synced")}
              </span>
            </div>

            <ul className="relative space-y-2">
              <span className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/30 via-primary/10 to-transparent" />
              {events.map((ev, i) => {
                const Icon = EVENT_ICONS[ev.type] ?? CheckCircle2;
                const isActive = i === activeEvent;
                return (
                  <li
                    key={i}
                    className={`relative flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-all duration-500 ${
                      isActive
                        ? "border-primary/30 bg-primary/[0.06] translate-x-0.5"
                        : "border-white/[0.05] bg-white/[0.012]"
                    }`}
                  >
                    <span
                      className={`relative z-10 inline-flex size-7 items-center justify-center rounded-lg ring-2 ring-background transition ${
                        isActive
                          ? "bg-primary/20 text-primary"
                          : "bg-white/[0.04] text-muted-foreground"
                      }`}
                    >
                      <Icon className="size-3.5" />
                    </span>
                    <span className="text-[12.5px] text-foreground/85 flex-1 leading-snug">
                      {ev.text}
                    </span>
                    <ArrowRight
                      className={`size-3.5 transition ${
                        isActive ? "text-primary" : "text-muted-foreground/40"
                      }`}
                    />
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[10.5px] text-muted-foreground/80">
              <span>{t("liveEcosystem.feed.modules")}</span>
              <span className="tabular-nums">{t("liveEcosystem.feed.latency")}</span>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes corePulse {
          0%, 100% { transform: scale(1); opacity: 0.35; }
          50% { transform: scale(1.08); opacity: 0.7; }
        }
      `}</style>
    </section>
  );
}
