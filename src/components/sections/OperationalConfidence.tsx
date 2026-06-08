import {
  CalendarSync,
  MessagesSquare,
  Network,
  HeartHandshake,
  CheckCircle2,
  Workflow,
  CalendarClock,
  Eye,
  Radio,
  GitBranch,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Card = {
  title: string;
  text: string;
  Icon: LucideIcon;
  visual: React.ReactNode;
};

function ContinuityVisual() {
  return (
    <div className="relative h-44 rounded-xl border border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-7 gap-px p-4">
        {Array.from({ length: 35 }).map((_, i) => {
          const active = [4, 9, 12, 17, 22, 26, 31].includes(i);
          return (
            <div
              key={i}
              className={`rounded-[3px] ${
                active
                  ? "bg-primary/40 border border-primary/30"
                  : "bg-white/[0.02] border border-white/[0.04]"
              }`}
            />
          );
        })}
      </div>
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
          Synchronized
        </span>
        <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-primary/85">
          <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
          Stable
        </span>
      </div>
    </div>
  );
}

function CommunicationVisual() {
  const rows = [
    { who: "WhatsApp", note: "Reminder delivered", t: "09:14" },
    { who: "Form", note: "New request received", t: "09:21" },
    { who: "Scheduler", note: "Slot confirmed", t: "09:24" },
    { who: "Client", note: "Reply received", t: "09:27" },
  ];
  return (
    <div className="relative h-44 rounded-xl border border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden p-3">
      <div className="space-y-1.5">
        {rows.map((r) => (
          <div
            key={r.who}
            className="flex items-center justify-between rounded-md border border-white/[0.05] bg-white/[0.02] px-3 py-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary/70" />
              <span className="text-[11px] font-medium text-foreground/85">
                {r.who}
              </span>
              <span className="text-[11px] text-muted-foreground/80">{r.note}</span>
            </div>
            <span className="text-[10px] tabular-nums text-muted-foreground/60">
              {r.t}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function InfrastructureVisual() {
  return (
    <div className="relative h-44 rounded-xl border border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden">
      <svg viewBox="0 0 320 170" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="oc-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="hsl(var(--primary) / 0.05)" />
            <stop offset="50%" stopColor="hsl(var(--primary) / 0.35)" />
            <stop offset="100%" stopColor="hsl(var(--primary) / 0.05)" />
          </linearGradient>
        </defs>
        {[
          [60, 40, 160, 85],
          [60, 130, 160, 85],
          [260, 40, 160, 85],
          [260, 130, 160, 85],
          [160, 85, 160, 25],
        ].map(([x1, y1, x2, y2], i) => (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="url(#oc-line)"
            strokeWidth="1"
          />
        ))}
        {[
          [60, 40],
          [60, 130],
          [260, 40],
          [260, 130],
          [160, 25],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="6" fill="hsl(var(--background))" stroke="hsl(var(--primary) / 0.4)" />
            <circle cx={cx} cy={cy} r="2.5" fill="hsl(var(--primary) / 0.7)">
              <animate attributeName="opacity" values="0.4;1;0.4" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
        <circle cx={160} cy={85} r="14" fill="hsl(var(--primary) / 0.08)" stroke="hsl(var(--primary) / 0.4)" />
        <circle cx={160} cy={85} r="5" fill="hsl(var(--primary) / 0.8)" />
      </svg>
    </div>
  );
}

function HumanVisual() {
  return (
    <div className="relative h-44 rounded-xl border border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden p-4">
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
          Operational load
        </span>
        <span className="text-[10px] tabular-nums text-primary/85">−68%</span>
      </div>
      <div className="mt-3 space-y-2.5">
        {[
          { label: "Manual coordination", w: "22%" },
          { label: "Alerts & noise", w: "18%" },
          { label: "Repetitive replies", w: "26%" },
          { label: "Calm focus time", w: "82%", accent: true },
        ].map((r) => (
          <div key={r.label}>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-foreground/80">{r.label}</span>
              <span className="text-[10px] tabular-nums text-muted-foreground/60">
                {r.w}
              </span>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  r.accent ? "bg-emerald-400/60" : "bg-primary/40"
                }`}
                style={{ width: r.w }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const cards: Card[] = [
  {
    title: "Operational Continuity",
    text: "Appointments, confirmations, reminders and internal coordination remain synchronized across the workflow.",
    Icon: CalendarSync,
    visual: <ContinuityVisual />,
  },
  {
    title: "Centralized Communication",
    text: "WhatsApp, forms, scheduling and client communication operate inside one connected flow.",
    Icon: MessagesSquare,
    visual: <CommunicationVisual />,
  },
  {
    title: "Scalable Infrastructure",
    text: "LOQORA® is designed to grow with operational complexity without increasing coordination chaos.",
    Icon: Network,
    visual: <InfrastructureVisual />,
  },
  {
    title: "Human-Centered Operations",
    text: "Automation should reduce pressure, not create more complexity.",
    Icon: HeartHandshake,
    visual: <HumanVisual />,
  },
];

const trustStrip: { label: string; Icon: LucideIcon }[] = [
  { label: "Structured workflows", Icon: Workflow },
  { label: "Coordinated operations", Icon: GitBranch },
  { label: "Modern scheduling systems", Icon: CalendarClock },
  { label: "Workflow visibility", Icon: Eye },
  { label: "Multi-channel communication", Icon: Radio },
  { label: "Operational consistency", Icon: CheckCircle2 },
];

export function OperationalConfidence() {
  return (
    <section
      id="operational-confidence"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[55%] h-[45%] bg-primary/[0.03] blur-[200px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Trust & operational confidence
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            Operational Reliability Matters
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            Modern businesses depend on coordinated workflows, fast communication
            and operational consistency.
          </p>
        </div>

        {/* Cards grid */}
        <div className="mt-14 grid md:grid-cols-2 gap-4 md:gap-5">
          {cards.map(({ title, text, Icon, visual }) => (
            <article
              key={title}
              className="group relative glass-card rounded-2xl p-6 md:p-7 border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent transition-colors duration-500 hover:border-white/[0.1]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="max-w-md">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary">
                    <Icon className="size-4" />
                  </span>
                  <h3 className="mt-4 text-[1.1rem] font-semibold tracking-[-0.01em]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.65]">
                    {text}
                  </p>
                </div>
              </div>
              <div className="mt-5">{visual}</div>
            </article>
          ))}
        </div>

        {/* Trust strip */}
        <div className="mt-12 rounded-2xl border border-white/[0.06] bg-white/[0.015] px-5 md:px-8 py-5">
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            {trustStrip.map(({ label, Icon }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.16em] text-muted-foreground/80"
              >
                <Icon className="size-3.5 text-primary/80" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
