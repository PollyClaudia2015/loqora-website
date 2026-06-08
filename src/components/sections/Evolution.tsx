import { useTranslation } from "react-i18next";
import {
  GitBranch,
  MessageSquare,
  Eye,
  Activity,
  Layers,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Principle = { key: string; Icon: LucideIcon };

const principles: Principle[] = [
  { key: "connected", Icon: GitBranch },
  { key: "communication", Icon: MessageSquare },
  { key: "visibility", Icon: Eye },
  { key: "rhythm", Icon: Activity },
];

const evolutionStages = [
  { key: "scheduling", x: 80 },
  { key: "reminders", x: 240 },
  { key: "communication", x: 400 },
  { key: "visibility", x: 560 },
];

export function Evolution() {
  const { t } = useTranslation();

  return (
    <section
      id="evolution"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-0 right-0 w-[50%] h-[55%] bg-primary/[0.035] blur-[200px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("evolution.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("evolution.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("evolution.subtitle")}
          </p>
        </div>

        {/* Operational evolution visual */}
        <div className="mt-14 glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 md:px-8 py-5 border-b border-white/[0.05]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-7 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-primary">
                <Layers className="size-3.5" />
              </span>
              <div>
                <div className="text-[12.5px] font-medium tracking-[-0.005em]">
                  {t("evolution.standard.title")}
                </div>
                <div className="text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground/70">
                  {t("evolution.standard.subtitle")}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-5">
              {(["connected", "coordinated", "continuous"] as const).map((k) => (
                <div key={k} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
                  <span className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/80">
                    {t(`evolution.standard.status.${k}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Evolution stages diagram */}
          <div className="relative h-[300px] md:h-[340px]">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 640 340"
              preserveAspectRatio="xMidYMid meet"
              fill="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="evoPath" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0)" />
                  <stop offset="50%" stopColor="hsl(var(--primary) / 0.45)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
                </linearGradient>
                <linearGradient id="evoStage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0.12)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0.02)" />
                </linearGradient>
              </defs>

              {/* Horizontal evolution line */}
              <line
                x1={80}
                y1={170}
                x2={560}
                y2={170}
                stroke="url(#evoPath)"
                strokeWidth="1.5"
                strokeDasharray="4 6"
              />

              {/* Flowing dots along the evolution line */}
              {[0.15, 0.4, 0.65, 0.9].map((pos, i) => (
                <circle
                  key={i}
                  cx={80 + (560 - 80) * pos}
                  cy={170}
                  r="2.5"
                  fill="hsl(var(--primary) / 0.6)"
                >
                  <animate
                    attributeName="opacity"
                    values="0.3;0.9;0.3"
                    dur={`${2.5 + i * 0.4}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              ))}

              {/* Stage nodes */}
              {evolutionStages.map((stage, i) => (
                <g key={stage.key}>
                  {/* Stage pillar */}
                  <rect
                    x={stage.x - 48}
                    y={110}
                    width={96}
                    height={120}
                    rx={14}
                    fill="hsl(var(--background) / 0.4)"
                    stroke="hsl(var(--foreground) / 0.07)"
                    strokeWidth="1"
                  />
                  <rect
                    x={stage.x - 48}
                    y={110}
                    width={96}
                    height={60}
                    rx={14}
                    fill="url(#evoStage)"
                  />
                  {/* Top accent line */}
                  <line
                    x1={stage.x - 36}
                    y1={122}
                    x2={stage.x + 36}
                    y2={122}
                    stroke="hsl(var(--primary) / 0.35)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  {/* Stage label */}
                  <text
                    x={stage.x}
                    y={155}
                    textAnchor="middle"
                    fill="hsl(var(--foreground) / 0.85)"
                    fontSize="11"
                    fontWeight="500"
                    fontFamily="var(--font-sans)"
                  >
                    {t(`evolution.standard.stages.${stage.key}.label`)}
                  </text>
                  {/* Stage note */}
                  <text
                    x={stage.x}
                    y={195}
                    textAnchor="middle"
                    fill="hsl(var(--muted-foreground) / 0.65)"
                    fontSize="9"
                    letterSpacing="0.6"
                    fontFamily="var(--font-sans)"
                  >
                    {t(`evolution.standard.stages.${stage.key}.note`)}
                  </text>
                </g>
              ))}

              {/* Subtle baseline */}
              <line
                x1={60}
                y1={260}
                x2={580}
                y2={260}
                stroke="hsl(var(--foreground) / 0.04)"
                strokeWidth="1"
                strokeDasharray="3 8"
              />

              {/* Progress indicator at end */}
              <g transform="translate(590, 170)">
                <circle r="10" fill="hsl(var(--background) / 0.6)" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" />
                <text
                  x={0}
                  y={3}
                  textAnchor="middle"
                  fill="hsl(var(--primary) / 0.8)"
                  fontSize="8"
                  fontWeight="600"
                  fontFamily="var(--font-sans)"
                >
                  →
                </text>
              </g>
            </svg>

            {/* Bottom status band */}
            <div className="absolute inset-x-6 md:inset-x-10 bottom-5 flex items-center justify-between">
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground/60">
                {t("evolution.standard.footerLeft")}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] text-primary/85">
                <ArrowRight className="size-3" />
                {t("evolution.standard.footerRight")}
              </span>
            </div>
          </div>
        </div>

        {/* 4 principles */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {principles.map(({ key, Icon }) => (
            <article
              key={key}
              className="group relative glass-card rounded-2xl p-6 border-white/[0.06] bg-white/[0.015] transition-colors duration-500 hover:border-white/[0.1] hover:bg-white/[0.025]"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary">
                <Icon className="size-4" />
              </span>
              <h3 className="mt-4 text-[1.05rem] font-semibold tracking-[-0.01em]">
                {t(`evolution.principles.${key}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
                {t(`evolution.principles.${key}.description`)}
              </p>
            </article>
          ))}
        </div>

        {/* Evolution microblock */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent px-8 md:px-14 py-12 md:py-14">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/80">
                {t("evolution.micro.eyebrow")}
              </span>
            </div>
            <p className="mt-5 text-[20px] md:text-[24px] leading-[1.45] tracking-[-0.012em] text-foreground/90">
              {t("evolution.micro.line1")}
            </p>
            <p className="mt-3 text-[16px] md:text-[17px] leading-[1.55] text-muted-foreground">
              {t("evolution.micro.line2")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
