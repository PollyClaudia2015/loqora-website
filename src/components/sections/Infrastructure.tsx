import { useTranslation } from "react-i18next";
import {
  Link,
  Repeat,
  Eye,
  ShieldCheck,
  CircleDot,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Principle = { key: string; Icon: LucideIcon };

const principles: Principle[] = [
  { key: "connected", Icon: Link },
  { key: "continuous", Icon: Repeat },
  { key: "visibility", Icon: Eye },
  { key: "sustainable", Icon: ShieldCheck },
];

const infraNodes = [
  { key: "appointments", x: 180, y: 60 },
  { key: "communication", x: 480, y: 60 },
  { key: "reminders", x: 180, y: 220 },
  { key: "scheduling", x: 480, y: 220 },
];

export function Infrastructure() {
  const { t } = useTranslation();

  return (
    <section
      id="infrastructure"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-primary/[0.03] blur-[220px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("infrastructure.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("infrastructure.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("infrastructure.subtitle")}
          </p>
        </div>

        {/* Connected operational layer visual */}
        <div className="mt-14 glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 md:px-8 py-5 border-b border-white/[0.05]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-7 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-primary">
                <CircleDot className="size-3.5" />
              </span>
              <div>
                <div className="text-[12.5px] font-medium tracking-[-0.005em]">
                  {t("infrastructure.layer.title")}
                </div>
                <div className="text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground/70">
                  {t("infrastructure.layer.subtitle")}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-5">
              {(["appointments", "communication", "reminders"] as const).map((k) => (
                <div key={k} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
                  <span className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/80">
                    {t(`infrastructure.layer.nodes.${k}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Operational layer diagram */}
          <div className="relative h-[320px] md:h-[380px]">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 660 380"
              preserveAspectRatio="xMidYMid meet"
              fill="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="infraPath" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0)" />
                  <stop offset="50%" stopColor="hsl(var(--primary) / 0.45)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
                </linearGradient>
                <linearGradient id="infraCore" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0.18)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0.04)" />
                </linearGradient>
              </defs>

              {/* Connection paths from center to nodes */}
              {infraNodes.map((node) => {
                const cx = 330;
                const cy = 190;
                const mx = (node.x + cx) / 2;
                const my = (node.y + cy) / 2;
                return (
                  <g key={node.key}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={node.x}
                      y2={node.y}
                      stroke="url(#infraPath)"
                      strokeWidth="1.2"
                      strokeDasharray="4 6"
                    />
                    {/* Flow dot */}
                    <circle r="2.5" fill="hsl(var(--primary) / 0.7)">
                      <animateMotion
                        dur={`${3 + Math.random() * 2}s`}
                        repeatCount="indefinite"
                        path={`M${cx},${cy} L${node.x},${node.y}`}
                      />
                    </circle>
                  </g>
                );
              })}

              {/* Subtle cross-connections between nodes */}
              <line
                x1={180}
                y1={60}
                x2={480}
                y2={60}
                stroke="hsl(var(--foreground) / 0.04)"
                strokeWidth="1"
                strokeDasharray="3 8"
              />
              <line
                x1={180}
                y1={220}
                x2={480}
                y2={220}
                stroke="hsl(var(--foreground) / 0.04)"
                strokeWidth="1"
                strokeDasharray="3 8"
              />
              <line
                x1={180}
                y1={60}
                x2={180}
                y2={220}
                stroke="hsl(var(--foreground) / 0.04)"
                strokeWidth="1"
                strokeDasharray="3 8"
              />
              <line
                x1={480}
                y1={60}
                x2={480}
                y2={220}
                stroke="hsl(var(--foreground) / 0.04)"
                strokeWidth="1"
                strokeDasharray="3 8"
              />

              {/* Central operational layer */}
              <rect
                x={250}
                y={142}
                width={160}
                height={96}
                rx={16}
                fill="url(#infraCore)"
                stroke="hsl(var(--primary) / 0.15)"
                strokeWidth="1"
              />
              <text
                x={330}
                y={175}
                textAnchor="middle"
                fill="hsl(var(--foreground) / 0.85)"
                fontSize="12"
                fontWeight="500"
                fontFamily="var(--font-sans)"
              >
                {t("infrastructure.layer.core")}
              </text>
              <text
                x={330}
                y={195}
                textAnchor="middle"
                fill="hsl(var(--primary) / 0.85)"
                fontSize="10"
                fontWeight="500"
                letterSpacing="1.5"
                fontFamily="var(--font-sans)"
              >
                {t("infrastructure.layer.status")}
              </text>
              <text
                x={330}
                y={215}
                textAnchor="middle"
                fill="hsl(var(--muted-foreground) / 0.7)"
                fontSize="9"
                letterSpacing="1.2"
                fontFamily="var(--font-sans)"
              >
                {t("infrastructure.layer.caption")}
              </text>

              {/* Outer nodes */}
              {infraNodes.map((node) => (
                <g key={`node-${node.key}`}>
                  <rect
                    x={node.x - 56}
                    y={node.y - 28}
                    width={112}
                    height={56}
                    rx={12}
                    fill="hsl(var(--background) / 0.5)"
                    stroke="hsl(var(--foreground) / 0.06)"
                    strokeWidth="1"
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fill="hsl(var(--foreground) / 0.8)"
                    fontSize="10.5"
                    fontWeight="500"
                    letterSpacing="0.5"
                    fontFamily="var(--font-sans)"
                  >
                    {t(`infrastructure.layer.nodes.${node.key}`)}
                  </text>
                </g>
              ))}

              {/* Arrow markers on outer edges */}
              <g transform="translate(610, 190)">
                <circle r="14" fill="hsl(var(--background) / 0.6)" stroke="hsl(var(--foreground) / 0.06)" />
                <text
                  x={0}
                  y={3}
                  textAnchor="middle"
                  fill="hsl(var(--muted-foreground) / 0.65)"
                  fontSize="8"
                  fontFamily="var(--font-sans)"
                >
                  CRM
                </text>
              </g>
              <line
                x1={540}
                y1={190}
                x2={596}
                y2={190}
                stroke="hsl(var(--foreground) / 0.06)"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
            </svg>

            {/* Bottom status band inside visual */}
            <div className="absolute inset-x-6 md:inset-x-10 bottom-5 flex items-center justify-between">
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground/60">
                {t("infrastructure.layer.footerLeft")}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] text-primary/85">
                <ArrowRight className="size-3" />
                {t("infrastructure.layer.footerRight")}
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
                {t(`infrastructure.principles.${key}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
                {t(`infrastructure.principles.${key}.description`)}
              </p>
            </article>
          ))}
        </div>

        {/* Infrastructure microblock */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent px-8 md:px-14 py-12 md:py-14">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/80">
                {t("infrastructure.micro.eyebrow")}
              </span>
            </div>
            <p className="mt-5 text-[20px] md:text-[24px] leading-[1.45] tracking-[-0.012em] text-foreground/90">
              {t("infrastructure.micro.line1")}
            </p>
            <p className="mt-3 text-[16px] md:text-[17px] leading-[1.55] text-muted-foreground">
              {t("infrastructure.micro.line2")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
