import {
  Search,
  Workflow,
  GitMerge,
  Activity,
  LifeBuoy,
  Users,
  Eye,
  MessagesSquare,
  Compass,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Phase = {
  step: string;
  title: string;
  text: string;
  Icon: LucideIcon;
  visual: React.ReactNode;
};

function DiscoveryVisual() {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-3">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
        <span>Workflow map</span>
        <span>analysis</span>
      </div>
      <svg viewBox="0 0 260 90" className="mt-3 h-20 w-full" aria-hidden>
        {[
          [20, 45, 90, 25],
          [90, 25, 160, 60],
          [160, 60, 230, 30],
          [90, 25, 160, 25],
          [20, 45, 90, 65],
        ].map(([x1, y1, x2, y2], i) => (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="hsl(var(--primary) / 0.35)"
            strokeWidth="0.9"
            strokeDasharray="3 4"
          />
        ))}
        {[
          [20, 45],
          [90, 25],
          [90, 65],
          [160, 60],
          [160, 25],
          [230, 30],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="4"
            fill="hsl(var(--background))"
            stroke="hsl(var(--primary) / 0.5)"
          />
        ))}
      </svg>
    </div>
  );
}

function StructuringVisual() {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-3">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
        <span>Flow architecture</span>
        <span>configured</span>
      </div>
      <div className="mt-3 space-y-1.5">
        {["Scheduling", "Communication", "Coordination"].map((l, i) => (
          <div key={l} className="flex items-center gap-2">
            <span className="text-[10.5px] w-24 text-foreground/80">{l}</span>
            <div className="flex-1 h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
              <div
                className="h-full rounded-full bg-primary/40"
                style={{ width: `${55 + i * 12}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function IntegrationVisual() {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-3">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
        <span>Progressive rollout</span>
        <span>stable</span>
      </div>
      <div className="mt-3 grid grid-cols-10 gap-1">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className={`h-3 rounded-[2px] border border-white/[0.04] ${
              i < 14 ? "bg-primary/40" : "bg-white/[0.03]"
            }`}
          />
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] tabular-nums text-muted-foreground/60">
        <span>Phase 3 · 70%</span>
        <span className="text-primary/85">no disruption</span>
      </div>
    </div>
  );
}

function StabilityVisual() {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-3">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
        <span>Operational dashboard</span>
        <span className="inline-flex items-center gap-1.5 text-primary/85">
          <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
          Live
        </span>
      </div>
      <div className="mt-3 flex items-end gap-1.5 h-14">
        {[42, 55, 50, 62, 58, 66, 70].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-gradient-to-t from-primary/15 to-primary/45"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

const phases: Phase[] = [
  {
    step: "Phase 01",
    title: "Operational Discovery",
    text: "We analyze how your current operations move today.",
    Icon: Search,
    visual: <DiscoveryVisual />,
  },
  {
    step: "Phase 02",
    title: "Workflow Structuring",
    text: "LOQORA® is configured around your existing operational structure.",
    Icon: Workflow,
    visual: <StructuringVisual />,
  },
  {
    step: "Phase 03",
    title: "Progressive Integration",
    text: "Implementation happens progressively to avoid operational disruption.",
    Icon: GitMerge,
    visual: <IntegrationVisual />,
  },
  {
    step: "Phase 04",
    title: "Operational Stability",
    text: "The business gains operational clarity without increasing complexity.",
    Icon: Activity,
    visual: <StabilityVisual />,
  },
];

const sideElements: { label: string; Icon: LucideIcon }[] = [
  { label: "Onboarding guidance", Icon: Compass },
  { label: "Team adaptation", Icon: Users },
  { label: "Workflow visibility", Icon: Eye },
  { label: "Operational support", Icon: LifeBuoy },
  { label: "Connected communication", Icon: MessagesSquare },
];

export function Implementation() {
  return (
    <section
      id="implementation"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[55%] h-[50%] bg-primary/[0.03] blur-[220px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Implementation experience
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            Designed For Smooth Operational Implementation
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            LOQORA® is implemented progressively around the operational reality
            of your business.
          </p>
        </div>

        {/* Phases timeline */}
        <div className="mt-14 relative">
          {/* Connecting horizontal line */}
          <div
            className="hidden lg:block absolute top-[88px] left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
            aria-hidden
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {phases.map(({ step, title, text, Icon, visual }, i) => (
              <article
                key={step}
                className="relative glass-card rounded-2xl p-6 border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/65">
                    {step}
                  </span>
                  <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary">
                    <Icon className="size-4" />
                  </span>
                </div>
                {/* timeline node for lg+ */}
                <div
                  className="hidden lg:block absolute top-[80px] left-1/2 -translate-x-1/2 size-3 rounded-full bg-background border border-primary/50"
                  aria-hidden
                />
                <h3 className="mt-5 text-[1.05rem] font-semibold tracking-[-0.01em]">
                  {title}
                </h3>
                <p className="mt-2 text-[13px] text-muted-foreground leading-[1.6]">
                  {text}
                </p>
                <div className="mt-5">{visual}</div>
                <div
                  className="mt-5 h-1 rounded-full bg-white/[0.04] overflow-hidden"
                  aria-hidden
                >
                  <div
                    className="h-full bg-gradient-to-r from-primary/30 to-primary/60"
                    style={{ width: `${(i + 1) * 25}%` }}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Side elements strip */}
        <div className="mt-12 rounded-2xl border border-white/[0.06] bg-white/[0.015] px-5 md:px-8 py-5">
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            {sideElements.map(({ label, Icon }) => (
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

        {/* Bottom statement */}
        <div className="mt-10 text-center">
          <p className="text-[15px] md:text-[16px] text-muted-foreground/85 leading-[1.6] max-w-3xl mx-auto">
            Modern operational systems should reduce pressure from day one.
          </p>
        </div>
      </div>
    </section>
  );
}
