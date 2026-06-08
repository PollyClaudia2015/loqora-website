import {
  Clock3,
  Users,
  Layers,
  Activity,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Point = {
  quote: string;
  text: string;
  Icon: LucideIcon;
  visual: React.ReactNode;
};

function LaterVisual() {
  return (
    <div className="relative h-28 rounded-xl border border-white/[0.06] bg-white/[0.015] overflow-hidden p-3">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-muted-foreground/70">
        <span>Operational volume</span>
        <span className="tabular-nums">↑ 2.4×</span>
      </div>
      <svg viewBox="0 0 220 60" className="mt-2 h-12 w-full" aria-hidden>
        <path
          d="M0 50 C40 48 70 44 100 36 S170 12 220 6"
          fill="none"
          stroke="hsl(var(--primary) / 0.5)"
          strokeWidth="1.4"
        />
        <path
          d="M0 50 C40 48 70 44 100 36 S170 12 220 6 L220 60 L0 60 Z"
          fill="hsl(var(--primary) / 0.06)"
        />
      </svg>
    </div>
  );
}

function ManualVisual() {
  return (
    <div className="relative h-28 rounded-xl border border-white/[0.06] bg-white/[0.015] overflow-hidden p-3">
      <div className="space-y-1.5">
        {["Confirm appointment", "Resend reminder", "Reschedule call"].map((t) => (
          <div
            key={t}
            className="flex items-center justify-between rounded-md border border-white/[0.05] bg-white/[0.02] px-2.5 py-1.5"
          >
            <span className="text-[10.5px] text-foreground/80">{t}</span>
            <span className="text-[9.5px] uppercase tracking-[0.16em] text-muted-foreground/55">
              repeat
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ToolsVisual() {
  const tools = ["CRM", "Mail", "Sheet", "Chat", "Cal"];
  return (
    <div className="relative h-28 rounded-xl border border-white/[0.06] bg-white/[0.015] overflow-hidden">
      <svg viewBox="0 0 260 110" className="absolute inset-0 h-full w-full" aria-hidden>
        {tools.map((_, i) => {
          const x = 30 + i * 50;
          return (
            <g key={i}>
              <rect x={x - 14} y={20} width="28" height="20" rx="4" fill="hsl(var(--background))" stroke="hsl(var(--foreground) / 0.1)" />
              <line x1={x} y1={40} x2={x + ((i % 2) * 30 - 15)} y2={80} stroke="hsl(var(--foreground) / 0.08)" strokeDasharray="3 4" />
            </g>
          );
        })}
      </svg>
      <div className="absolute inset-x-0 bottom-2 flex justify-around text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground/60">
        {tools.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}

function BusyVisual() {
  return (
    <div className="relative h-28 rounded-xl border border-white/[0.06] bg-white/[0.015] overflow-hidden p-3">
      <div className="grid grid-cols-12 gap-1">
        {Array.from({ length: 36 }).map((_, i) => {
          const intensity = Math.min(1, (i % 12) / 9 + (i > 24 ? 0.3 : 0));
          return (
            <div
              key={i}
              className="h-3 rounded-[2px] border border-white/[0.04]"
              style={{ background: `hsl(var(--primary) / ${0.04 + intensity * 0.22})` }}
            />
          );
        })}
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-muted-foreground/60">
        <span>Workload density</span>
        <span>growth phase</span>
      </div>
    </div>
  );
}

function ComplexityVisual() {
  return (
    <div className="relative h-28 rounded-xl border border-white/[0.06] bg-white/[0.015] overflow-hidden">
      <svg viewBox="0 0 260 110" className="absolute inset-0 h-full w-full" aria-hidden>
        {/* tangled left */}
        <g opacity="0.45">
          {Array.from({ length: 6 }).map((_, i) => (
            <path
              key={i}
              d={`M10 ${20 + i * 12} C 60 ${10 + i * 18}, 90 ${90 - i * 10}, 120 ${30 + i * 10}`}
              fill="none"
              stroke="hsl(var(--foreground) / 0.18)"
              strokeWidth="0.8"
            />
          ))}
        </g>
        <line x1="130" y1="10" x2="130" y2="100" stroke="hsl(var(--foreground) / 0.08)" strokeDasharray="2 4" />
        {/* clean right */}
        {[28, 48, 68, 88].map((y) => (
          <line key={y} x1="145" y1={y} x2="248" y2={y} stroke="hsl(var(--primary) / 0.45)" strokeWidth="1" />
        ))}
      </svg>
    </div>
  );
}

const points: Point[] = [
  {
    quote: "We'll organize it later.",
    text: "Manual coordination works… until operational volume starts increasing.",
    Icon: Clock3,
    visual: <LaterVisual />,
  },
  {
    quote: "The team already handles it manually.",
    text: "Over time, repetitive operational tasks quietly consume focus and energy.",
    Icon: Users,
    visual: <ManualVisual />,
  },
  {
    quote: "We use multiple tools already.",
    text: "Fragmented systems often create more coordination pressure instead of less.",
    Icon: Layers,
    visual: <ToolsVisual />,
  },
  {
    quote: "We're too busy right now.",
    text: "Operational friction usually grows during periods of business growth.",
    Icon: Activity,
    visual: <BusyVisual />,
  },
  {
    quote: "We don't want more complexity.",
    text: "The right operational layer should simplify workflows, not complicate them.",
    Icon: Sparkles,
    visual: <ComplexityVisual />,
  },
];

export function ModernizationDelay() {
  return (
    <section
      id="modernization-delay"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/3 left-1/4 w-[45%] h-[45%] bg-primary/[0.03] blur-[200px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Operational modernization
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            Why Operational Modernization Often Gets Delayed
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            Most businesses don't ignore operational inefficiencies because they
            don't care. They delay them because daily operations already consume
            all available attention.
          </p>
        </div>

        {/* Points grid */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {points.map(({ quote, text, Icon, visual }) => (
            <article
              key={quote}
              className="group relative glass-card rounded-2xl p-6 border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent transition-colors duration-500 hover:border-white/[0.1]"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary">
                <Icon className="size-4" />
              </span>
              <blockquote className="mt-4 text-[1.05rem] font-semibold tracking-[-0.01em] leading-snug text-foreground/95">
                “{quote}”
              </blockquote>
              <p className="mt-2 text-[13px] text-muted-foreground leading-[1.6]">
                {text}
              </p>
              <div className="mt-5">{visual}</div>
            </article>
          ))}

          {/* Editorial closing card filling 6th slot on lg */}
          <article className="relative rounded-2xl border border-white/[0.06] bg-gradient-to-br from-primary/[0.05] via-white/[0.02] to-transparent p-6 md:p-7 overflow-hidden">
            <div
              className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
              aria-hidden
            />
            <div className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/80">
                Synchronizing
              </span>
            </div>

            {/* Transition visual: fragmented → coordinated */}
            <svg viewBox="0 0 280 110" className="mt-5 h-24 w-full" aria-hidden>
              <g opacity="0.5">
                {[
                  [10, 20, 120, 55],
                  [10, 50, 120, 55],
                  [10, 80, 120, 55],
                  [10, 35, 120, 55],
                  [10, 65, 120, 55],
                ].map(([x1, y1, x2, y2], i) => (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="hsl(var(--foreground) / 0.22)"
                    strokeWidth="0.8"
                  />
                ))}
              </g>
              <circle cx={120} cy={55} r="10" fill="hsl(var(--primary) / 0.12)" stroke="hsl(var(--primary) / 0.5)" />
              <circle cx={120} cy={55} r="3" fill="hsl(var(--primary) / 0.85)" />
              {[30, 55, 80].map((y) => (
                <line
                  key={y}
                  x1={132}
                  y1={y}
                  x2={265}
                  y2={y}
                  stroke="hsl(var(--primary) / 0.45)"
                  strokeWidth="1"
                />
              ))}
              {[30, 55, 80].map((y) => (
                <circle key={y} cx={265} cy={y} r="2.5" fill="hsl(var(--primary) / 0.7)" />
              ))}
            </svg>

            <p className="mt-5 text-[13.5px] text-foreground/85 leading-[1.6]">
              Fragmented coordination slowly aligns into a single operational
              rhythm.
            </p>
          </article>
        </div>

        {/* Bottom statement */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.03] to-transparent px-8 md:px-12 py-10 md:py-12">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            aria-hidden
          />
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="max-w-3xl text-[18px] md:text-[20px] leading-[1.5] tracking-[-0.012em] text-foreground/90">
              LOQORA® is designed to reduce operational pressure through connected
              workflows, automated coordination and structured communication.
            </p>
            <div className="hidden md:flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-primary/85">
              <span className="h-px w-10 bg-primary/40" />
              Less pressure
              <ArrowRight className="size-3.5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
