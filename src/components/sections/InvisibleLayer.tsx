import { useEffect, useState } from "react";
import {
  CalendarCheck,
  Building2,
  MessageCircle,
  Users,
  Sparkles,
  Bell,
  CheckCircle2,
  Workflow,
  UserPlus,
  Inbox,
  CalendarClock,
  Stethoscope,
  Home,
  Hotel,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const surface: { label: string; Icon: LucideIcon }[] = [
  { label: "Smooth appointments", Icon: CalendarCheck },
  { label: "Calm reception", Icon: Building2 },
  { label: "Fast confirmations", Icon: CheckCircle2 },
  { label: "Professional communication", Icon: MessageCircle },
  { label: "Coordinated teams", Icon: Users },
  { label: "Organized schedules", Icon: CalendarClock },
];

const invisible: { label: string; Icon: LucideIcon }[] = [
  { label: "Workflow synchronization", Icon: Workflow },
  { label: "Reminder systems", Icon: Bell },
  { label: "Communication routing", Icon: MessageCircle },
  { label: "Scheduling coordination", Icon: CalendarClock },
  { label: "Operational timelines", Icon: Sparkles },
  { label: "Automated follow-ups", Icon: Inbox },
];

const liveStates: { label: string; Icon: LucideIcon }[] = [
  { label: "Reminder delivered", Icon: Bell },
  { label: "Appointment confirmed", Icon: CheckCircle2 },
  { label: "Workflow synchronized", Icon: Workflow },
  { label: "Lead assigned", Icon: UserPlus },
  { label: "Client responded", Icon: Inbox },
  { label: "Schedule updated", Icon: CalendarClock },
];

const humanMoments: { label: string; Icon: LucideIcon }[] = [
  { label: "A calmer clinic reception", Icon: Stethoscope },
  { label: "A broker moving smoothly between visits", Icon: Home },
  { label: "A hospitality team coordinating efficiently", Icon: Hotel },
  { label: "Fewer interruptions during operations", Icon: Sparkles },
];

function CinematicLayerVisual() {
  return (
    <svg viewBox="0 0 760 280" className="w-full h-full" aria-hidden>
      <defs>
        <linearGradient id="iol-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="hsl(var(--primary) / 0)" />
          <stop offset="50%" stopColor="hsl(var(--primary) / 0.45)" />
          <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
        </linearGradient>
        <linearGradient id="iol-surface" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--foreground) / 0.04)" />
          <stop offset="100%" stopColor="hsl(var(--foreground) / 0)" />
        </linearGradient>
      </defs>

      {/* Surface band */}
      <rect x="0" y="20" width="760" height="80" fill="url(#iol-surface)" />
      <line x1="20" y1="100" x2="740" y2="100" stroke="hsl(var(--foreground) / 0.08)" strokeDasharray="2 6" />

      {/* Surface icons (just soft dots representing calm activity) */}
      {[80, 200, 320, 440, 560, 680].map((x, i) => (
        <g key={`s-${i}`}>
          <circle cx={x} cy={60} r="11" fill="hsl(var(--background))" stroke="hsl(var(--foreground) / 0.12)" />
          <circle cx={x} cy={60} r="3" fill="hsl(var(--foreground) / 0.35)" />
        </g>
      ))}

      {/* Invisible underlying lanes */}
      {[150, 190, 230].map((y, idx) => (
        <g key={`lane-${idx}`}>
          <line x1="20" y1={y} x2="740" y2={y} stroke="hsl(var(--foreground) / 0.05)" />
          <line x1="20" y1={y} x2="740" y2={y} stroke="url(#iol-line)" strokeWidth="1.1" />
          <circle r="3" fill={`hsl(var(--primary) / ${0.55 - idx * 0.1})`}>
            <animateMotion path={`M20 ${y} L740 ${y}`} dur={`${9 + idx * 2}s`} repeatCount="indefinite" />
          </circle>
          <circle r="6" fill={`hsl(var(--primary) / ${0.1 - idx * 0.02})`}>
            <animateMotion path={`M20 ${y} L740 ${y}`} dur={`${9 + idx * 2}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}

      {/* Vertical connections surface ↔ invisible */}
      {[80, 200, 320, 440, 560, 680].map((x, i) => (
        <line
          key={`c-${i}`}
          x1={x}
          y1={72}
          x2={x}
          y2={150}
          stroke="hsl(var(--primary) / 0.18)"
          strokeWidth="0.8"
          strokeDasharray="2 5"
        />
      ))}

      {/* Labels */}
      <text x="20" y="14" fill="hsl(var(--muted-foreground) / 0.7)" fontSize="9" letterSpacing="2" fontFamily="var(--font-sans)">
        SURFACE EXPERIENCE
      </text>
      <text x="20" y="262" fill="hsl(var(--primary) / 0.75)" fontSize="9" letterSpacing="2" fontFamily="var(--font-sans)">
        INVISIBLE OPERATIONAL LAYER
      </text>
    </svg>
  );
}

export function InvisibleLayer() {
  const [activeState, setActiveState] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActiveState((i) => (i + 1) % liveStates.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="invisible-layer"
      className="relative py-20 md:py-28 section-divider overflow-hidden"
    >
      {/* Cinematic ambient lighting */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[55%] bg-primary/[0.045] blur-[240px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[35%] h-[35%] bg-primary/[0.025] blur-[220px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header — centered editorial */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Invisible operational layer
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.08] tracking-[-0.02em]">
            The Invisible Operational Layer
          </h2>
          <p className="mt-5 text-[16px] md:text-[17px] text-muted-foreground leading-[1.65]">
            Behind smoother appointments, faster communication and coordinated
            workflows is an operational layer most clients never see — but every
            business feels.
          </p>
        </div>

        {/* Cinematic dual-layer visual */}
        <div className="mt-16 relative rounded-3xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] via-white/[0.01] to-transparent overflow-hidden">
          <div
            className="absolute top-0 left-12 right-12 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="px-6 md:px-10 pt-6 pb-2 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
                Two layers · one ecosystem
              </div>
              <div className="mt-1 text-[13px] text-foreground/85">
                Calm surface · synchronized infrastructure
              </div>
            </div>
            <div className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-primary/85">
              <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
              Quietly running
            </div>
          </div>
          <div className="px-3 md:px-6 pb-6 h-[260px] md:h-[300px]">
            <CinematicLayerVisual />
          </div>
        </div>

        {/* Surface vs Invisible columns */}
        <div className="mt-10 grid md:grid-cols-2 gap-4 md:gap-5">
          {/* Surface */}
          <article className="relative glass-card rounded-2xl p-6 md:p-7 border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
                Surface experience
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/55">
                What clients feel
              </span>
            </div>
            <h3 className="mt-3 text-[1.1rem] font-semibold tracking-[-0.01em] text-foreground/90">
              Calm, organized, fluid
            </h3>
            <ul className="mt-5 space-y-2">
              {surface.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-2.5 rounded-md border border-white/[0.05] bg-white/[0.02] px-3 py-2 text-[12.5px] text-foreground/85"
                >
                  <Icon className="size-3.5 text-muted-foreground/70" />
                  {label}
                </li>
              ))}
            </ul>
          </article>

          {/* Invisible */}
          <article className="relative rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/[0.05] via-white/[0.02] to-transparent p-6 md:p-7 overflow-hidden">
            <div
              className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
              aria-hidden
            />
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-primary/85">
                Invisible operational layer
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
                <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
                Synchronized
              </span>
            </div>
            <h3 className="mt-3 text-[1.1rem] font-semibold tracking-[-0.01em] text-foreground/95">
              Quietly coordinating everything
            </h3>
            <ul className="mt-5 space-y-2">
              {invisible.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-2.5 rounded-md border border-white/[0.06] bg-white/[0.025] px-3 py-2 text-[12.5px] text-foreground/85"
                >
                  <Icon className="size-3.5 text-primary/85" />
                  {label}
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Live operational states */}
        <div className="mt-10 rounded-2xl border border-white/[0.06] bg-white/[0.015] px-5 md:px-8 py-5">
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            {liveStates.map(({ label, Icon }, i) => {
              const isActive = i === activeState;
              return (
                <div
                  key={label}
                  className={`inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.16em] transition-colors duration-500 ${
                    isActive ? "text-foreground/95" : "text-muted-foreground/65"
                  }`}
                >
                  <Icon
                    className={`size-3.5 transition-colors duration-500 ${
                      isActive ? "text-primary" : "text-muted-foreground/50"
                    }`}
                  />
                  {label}
                  {isActive && (
                    <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Human micro-moments */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {humanMoments.map(({ label, Icon }) => (
            <div
              key={label}
              className="flex items-start gap-3 rounded-xl border border-white/[0.05] bg-white/[0.015] px-4 py-4"
            >
              <span className="inline-flex size-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary/85">
                <Icon className="size-3.5" />
              </span>
              <span className="text-[12.5px] text-foreground/85 leading-snug pt-1">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom text strip */}
        <div className="mt-14 text-center">
          <p className="text-[15px] md:text-[16px] text-muted-foreground/85 leading-[1.6] max-w-3xl mx-auto">
            The best operational systems are often the ones clients never notice
            — because everything simply works.
          </p>
        </div>
      </div>
    </section>
  );
}
