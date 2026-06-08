import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Bell,
  MessageCircle,
  Workflow,
  CalendarCheck,
  Users,
  Building2,
  Stethoscope,
  Home,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Moment = { label: string; Icon: LucideIcon; t: string };

const moments: Moment[] = [
  { label: "Appointment confirmed", Icon: CheckCircle2, t: "09:02" },
  { label: "Reminder delivered", Icon: Bell, t: "09:14" },
  { label: "Client replied", Icon: MessageCircle, t: "09:21" },
  { label: "Workflow completed", Icon: Workflow, t: "09:36" },
  { label: "Agenda synchronized", Icon: CalendarCheck, t: "09:48" },
  { label: "Internal coordination updated", Icon: Users, t: "10:02" },
];

const humanLayer: { label: string; Icon: LucideIcon }[] = [
  { label: "Calmer reception environment", Icon: Building2 },
  { label: "Smoother broker coordination", Icon: Home },
  { label: "Organized clinic workflow", Icon: Stethoscope },
  { label: "Less operational interruption", Icon: Workflow },
];

function RhythmTimeline() {
  // 4 stacked lanes with traveling pulses
  const lanes = [
    { y: 30, dur: "9s", color: 0.55 },
    { y: 70, dur: "11s", color: 0.4 },
    { y: 110, dur: "13s", color: 0.5 },
    { y: 150, dur: "10s", color: 0.35 },
  ];
  return (
    <svg viewBox="0 0 760 180" className="h-44 md:h-56 w-full" aria-hidden>
      <defs>
        <linearGradient id="rhythm-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="hsl(var(--primary) / 0)" />
          <stop offset="50%" stopColor="hsl(var(--primary) / 0.35)" />
          <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
        </linearGradient>
      </defs>
      {lanes.map((l, i) => (
        <g key={i}>
          <line
            x1="20"
            y1={l.y}
            x2="740"
            y2={l.y}
            stroke="hsl(var(--foreground) / 0.06)"
            strokeWidth="1"
          />
          <line
            x1="20"
            y1={l.y}
            x2="740"
            y2={l.y}
            stroke="url(#rhythm-line)"
            strokeWidth="1.2"
          />
          {/* tick marks */}
          {Array.from({ length: 12 }).map((_, k) => (
            <line
              key={k}
              x1={40 + k * 60}
              y1={l.y - 3}
              x2={40 + k * 60}
              y2={l.y + 3}
              stroke="hsl(var(--foreground) / 0.08)"
              strokeWidth="0.8"
            />
          ))}
          {/* traveling pulse */}
          <circle r="3.5" fill={`hsl(var(--primary) / ${l.color})`}>
            <animateMotion
              path={`M20 ${l.y} L740 ${l.y}`}
              dur={l.dur}
              repeatCount="indefinite"
            />
          </circle>
          {/* soft glow trailing dot */}
          <circle r="6" fill={`hsl(var(--primary) / ${l.color * 0.15})`}>
            <animateMotion
              path={`M20 ${l.y} L740 ${l.y}`}
              dur={l.dur}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}
      {/* anchor nodes */}
      {[20, 740].map((x) =>
        lanes.map((l, i) => (
          <circle
            key={`${x}-${i}`}
            cx={x}
            cy={l.y}
            r="3"
            fill="hsl(var(--background))"
            stroke="hsl(var(--primary) / 0.5)"
            strokeWidth="1"
          />
        ))
      )}
    </svg>
  );
}

export function OperationalRhythm() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % moments.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="operational-rhythm"
      className="relative py-20 md:py-28 section-divider overflow-hidden"
    >
      {/* Cinematic ambient lighting */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[60%] bg-primary/[0.04] blur-[240px] rounded-full" />
        <div className="absolute bottom-0 left-1/3 w-[40%] h-[35%] bg-primary/[0.025] blur-[200px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header — centered editorial */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Operational rhythm
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.08] tracking-[-0.02em]">
            Operational Rhythm
          </h2>
          <p className="mt-5 text-[16px] md:text-[17px] text-muted-foreground leading-[1.65]">
            Modern businesses perform better when communication, scheduling and
            workflows move in sync.
          </p>
        </div>

        {/* Cinematic timeline visual */}
        <div className="mt-16 relative rounded-3xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] via-white/[0.01] to-transparent overflow-hidden">
          <div
            className="absolute top-0 left-12 right-12 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="px-6 md:px-10 pt-6 md:pt-8 pb-2 flex items-center justify-between">
            <div>
              <div className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
                Synchronized lanes
              </div>
              <div className="mt-1 text-[13px] text-foreground/85">
                Communication · Scheduling · Workflows · Coordination
              </div>
            </div>
            <div className="hidden md:inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-primary/85">
              <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
              In rhythm
            </div>
          </div>
          <div className="px-3 md:px-6 pb-6">
            <RhythmTimeline />
          </div>
        </div>

        {/* Micro-moments */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {moments.map(({ label, Icon, t }, i) => {
            const isActive = i === active;
            return (
              <div
                key={label}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 transition-all duration-500 ${
                  isActive
                    ? "border-primary/25 bg-primary/[0.05]"
                    : "border-white/[0.06] bg-white/[0.015]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex size-8 items-center justify-center rounded-lg border transition-colors duration-500 ${
                      isActive
                        ? "border-primary/30 bg-primary/[0.1] text-primary"
                        : "border-white/[0.06] bg-white/[0.025] text-muted-foreground/70"
                    }`}
                  >
                    <Icon className="size-3.5" />
                  </span>
                  <span
                    className={`text-[12.5px] tracking-[-0.005em] transition-colors duration-500 ${
                      isActive ? "text-foreground/95" : "text-muted-foreground/85"
                    }`}
                  >
                    {label}
                  </span>
                </div>
                <span className="text-[10px] tabular-nums uppercase tracking-[0.18em] text-muted-foreground/55">
                  {t}
                </span>
              </div>
            );
          })}
        </div>

        {/* Human layer */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {humanLayer.map(({ label, Icon }) => (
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
            Operational performance is often defined by how smoothly the business
            moves behind the scenes.
          </p>
        </div>
      </div>
    </section>
  );
}
