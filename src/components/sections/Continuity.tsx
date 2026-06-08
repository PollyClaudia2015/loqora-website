import { useTranslation } from "react-i18next";
import {
  GitBranch,
  Clock,
  Eye,
  Activity,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Principle = { key: string; Icon: LucideIcon };

const principles: Principle[] = [
  { key: "consistent", Icon: GitBranch },
  { key: "timing", Icon: Clock },
  { key: "visibility", Icon: Eye },
  { key: "continuity", Icon: Activity },
];

const loopNodes = [
  { key: "confirm", angle: 0 },
  { key: "remind", angle: 90 },
  { key: "sync", angle: 180 },
  { key: "flow", angle: 270 },
];

export function Continuity() {
  const { t } = useTranslation();

  const cx = 200;
  const cy = 140;
  const r = 90;

  return (
    <section
      id="continuity"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute bottom-0 left-1/4 w-[55%] h-[55%] bg-primary/[0.035] blur-[200px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("continuity.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("continuity.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("continuity.subtitle")}
          </p>
        </div>

        {/* Continuity loop visual */}
        <div className="mt-14 glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 md:px-8 py-5 border-b border-white/[0.05]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-7 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-primary">
                <RefreshCw className="size-3.5" />
              </span>
              <div>
                <div className="text-[12.5px] font-medium tracking-[-0.005em]">
                  {t("continuity.loop.title")}
                </div>
                <div className="text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground/70">
                  {t("continuity.loop.subtitle")}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-5">
              {(["stable", "continuous", "coordinated"] as const).map((k) => (
                <div key={k} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
                  <span className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/80">
                    {t(`continuity.loop.status.${k}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Continuity cycle diagram */}
          <div className="relative h-[320px] md:h-[360px]">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 400 360"
              preserveAspectRatio="xMidYMid meet"
              fill="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="loopStroke" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0.5)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0.1)" />
                </linearGradient>
                <linearGradient id="loopNode" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0.14)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0.03)" />
                </linearGradient>
              </defs>

              {/* Outer continuity ring */}
              <circle
                cx={cx}
                cy={cy}
                r={r}
                stroke="hsl(var(--foreground) / 0.05)"
                strokeWidth="1"
                fill="none"
                strokeDasharray="4 6"
              />
              {/* Active continuity arc */}
              <circle
                cx={cx}
                cy={cy}
                r={r}
                stroke="url(#loopStroke)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * r * 0.75} ${2 * Math.PI * r}`}
                transform="rotate(-90 200 140)"
              />

              {/* Orbiting continuity dot */}
              <circle r="3" fill="hsl(var(--primary) / 0.8)">
                <animateMotion
                  dur="6s"
                  repeatCount="indefinite"
                  path={`M ${cx + r} ${cy} A ${r} ${r} 0 1 1 ${cx + r - 0.01} ${cy}`}
                />
              </circle>

              {/* Inner calm ring */}
              <circle
                cx={cx}
                cy={cy}
                r={r - 36}
                stroke="hsl(var(--foreground) / 0.04)"
                strokeWidth="1"
                fill="none"
                strokeDasharray="2 5"
              />

              {/* Center hub */}
              <circle
                cx={cx}
                cy={cy}
                r={32}
                fill="hsl(var(--background) / 0.5)"
                stroke="hsl(var(--primary) / 0.2)"
                strokeWidth="1"
              />
              <text
                x={cx}
                y={cy - 6}
                textAnchor="middle"
                fill="hsl(var(--foreground) / 0.85)"
                fontSize="10"
                fontWeight="500"
                fontFamily="var(--font-sans)"
              >
                {t("continuity.loop.core")}
              </text>
              <text
                x={cx}
                y={cy + 10}
                textAnchor="middle"
                fill="hsl(var(--primary) / 0.8)"
                fontSize="9"
                fontWeight="500"
                letterSpacing="1"
                fontFamily="var(--font-sans)"
              >
                {t("continuity.loop.coreStatus")}
              </text>

              {/* Loop nodes */}
              {loopNodes.map((node) => {
                const rad = ((node.angle - 90) * Math.PI) / 180;
                const nx = cx + r * Math.cos(rad);
                const ny = cy + r * Math.sin(rad);
                return (
                  <g key={node.key}>
                    <circle
                      cx={nx}
                      cy={ny}
                      r={18}
                      fill="hsl(var(--background) / 0.6)"
                      stroke="hsl(var(--foreground) / 0.08)"
                      strokeWidth="1"
                    />
                    <circle
                      cx={nx}
                      cy={ny}
                      r={14}
                      fill="url(#loopNode)"
                      stroke="hsl(var(--primary) / 0.2)"
                      strokeWidth="1"
                    />
                    <text
                      x={nx}
                      y={ny + 32}
                      textAnchor="middle"
                      fill="hsl(var(--foreground) / 0.75)"
                      fontSize="9.5"
                      fontWeight="500"
                      fontFamily="var(--font-sans)"
                    >
                      {t(`continuity.loop.nodes.${node.key}`)}
                    </text>
                  </g>
                );
              })}

              {/* Bottom timeline bar */}
              <line
                x1={40}
                y1={280}
                x2={360}
                y2={280}
                stroke="hsl(var(--foreground) / 0.05)"
                strokeWidth="1"
                strokeDasharray="3 7"
              />
              {[
                { x: 60, label: t("continuity.loop.timeline.morning") },
                { x: 153, label: t("continuity.loop.timeline.midday") },
                { x: 247, label: t("continuity.loop.timeline.afternoon") },
                { x: 340, label: t("continuity.loop.timeline.evening") },
              ].map((tItem) => (
                <g key={tItem.label}>
                  <circle
                    cx={tItem.x}
                    cy={280}
                    r="3"
                    fill="hsl(var(--primary) / 0.5)"
                  />
                  <text
                    x={tItem.x}
                    y={300}
                    textAnchor="middle"
                    fill="hsl(var(--muted-foreground) / 0.6)"
                    fontSize="8.5"
                    letterSpacing="0.5"
                    fontFamily="var(--font-sans)"
                  >
                    {tItem.label}
                  </text>
                </g>
              ))}
            </svg>

            {/* Bottom status band */}
            <div className="absolute inset-x-6 md:inset-x-10 bottom-5 flex items-center justify-between">
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground/60">
                {t("continuity.loop.footerLeft")}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] text-primary/85">
                <ArrowRight className="size-3" />
                {t("continuity.loop.footerRight")}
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
                {t(`continuity.principles.${key}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
                {t(`continuity.principles.${key}.description`)}
              </p>
            </article>
          ))}
        </div>

        {/* Continuity microblock */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent px-8 md:px-14 py-12 md:py-14">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/80">
                {t("continuity.micro.eyebrow")}
              </span>
            </div>
            <p className="mt-5 text-[20px] md:text-[24px] leading-[1.45] tracking-[-0.012em] text-foreground/90">
              {t("continuity.micro.line1")}
            </p>
            <p className="mt-3 text-[16px] md:text-[17px] leading-[1.55] text-muted-foreground">
              {t("continuity.micro.line2")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
