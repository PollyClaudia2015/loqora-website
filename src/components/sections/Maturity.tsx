import { useTranslation } from "react-i18next";
import {
  Layers,
  MessageCircle,
  Eye,
  Shield,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Principle = { key: string; Icon: LucideIcon };

const principles: Principle[] = [
  { key: "structured", Icon: Layers },
  { key: "consistent", Icon: MessageCircle },
  { key: "oversight", Icon: Eye },
  { key: "calm", Icon: Shield },
];

const stackLayers = [
  { key: "visibility", y: 80 },
  { key: "coordination", y: 150 },
  { key: "foundation", y: 220 },
];

export function Maturity() {
  const { t } = useTranslation();

  return (
    <section
      id="maturity"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[55%] h-[50%] bg-primary/[0.03] blur-[200px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("maturity.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("maturity.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("maturity.subtitle")}
          </p>
        </div>

        {/* Operational maturity stack visual */}
        <div className="mt-14 glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 md:px-8 py-5 border-b border-white/[0.05]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-7 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-primary">
                <TrendingUp className="size-3.5" />
              </span>
              <div>
                <div className="text-[12.5px] font-medium tracking-[-0.005em]">
                  {t("maturity.stack.title")}
                </div>
                <div className="text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground/70">
                  {t("maturity.stack.subtitle")}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-5">
              {(["structured", "coordinated", "mature"] as const).map((k) => (
                <div key={k} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
                  <span className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/80">
                    {t(`maturity.stack.status.${k}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Maturity stack diagram */}
          <div className="relative h-[320px] md:h-[360px]">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 520 360"
              preserveAspectRatio="xMidYMid meet"
              fill="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="matLayer" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0.1)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0.02)" />
                </linearGradient>
                <linearGradient id="matLine" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0)" />
                  <stop offset="50%" stopColor="hsl(var(--primary) / 0.35)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
                </linearGradient>
              </defs>

              {/* Vertical spine */}
              <line
                x1={260}
                y1={60}
                x2={260}
                y2={300}
                stroke="url(#matLine)"
                strokeWidth="1.2"
                strokeDasharray="4 6"
              />

              {/* Flowing dots on spine */}
              {[0.25, 0.5, 0.75].map((pos, i) => (
                <circle
                  key={i}
                  cx={260}
                  cy={60 + (300 - 60) * pos}
                  r="2.5"
                  fill="hsl(var(--primary) / 0.55)"
                >
                  <animate
                    attributeName="opacity"
                    values="0.3;0.9;0.3"
                    dur={`${2.5 + i * 0.5}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              ))}

              {/* Layer bars */}
              {stackLayers.map((layer) => (
                <g key={layer.key}>
                  <rect
                    x={100}
                    y={layer.y - 22}
                    width={320}
                    height={44}
                    rx={10}
                    fill="hsl(var(--background) / 0.4)"
                    stroke="hsl(var(--foreground) / 0.07)"
                    strokeWidth="1"
                  />
                  <rect
                    x={100}
                    y={layer.y - 22}
                    width={320}
                    height={22}
                    rx={10}
                    fill="url(#matLayer)"
                  />
                  {/* Top accent */}
                  <line
                    x1={120}
                    y1={layer.y - 10}
                    x2={400}
                    y2={layer.y - 10}
                    stroke="hsl(var(--primary) / 0.3)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  {/* Label */}
                  <text
                    x={260}
                    y={layer.y + 4}
                    textAnchor="middle"
                    fill="hsl(var(--foreground) / 0.85)"
                    fontSize="11"
                    fontWeight="500"
                    fontFamily="var(--font-sans)"
                  >
                    {t(`maturity.stack.layers.${layer.key}.label`)}
                  </text>
                </g>
              ))}

              {/* Connection arrows between layers */}
              <line
                x1={260}
                y1={102}
                x2={260}
                y2={128}
                stroke="hsl(var(--primary) / 0.25)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <line
                x1={260}
                y1={172}
                x2={260}
                y2={198}
                stroke="hsl(var(--primary) / 0.25)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />

              {/* Maturity indicator */}
              <g transform="translate(260, 40)">
                <circle r="12" fill="hsl(var(--background) / 0.6)" stroke="hsl(var(--primary) / 0.25)" strokeWidth="1" />
                <text
                  x={0}
                  y={3}
                  textAnchor="middle"
                  fill="hsl(var(--primary) / 0.8)"
                  fontSize={8}
                  fontWeight="600"
                  fontFamily="var(--font-sans)"
                >
                  ↑
                </text>
              </g>

              {/* Subtle baseline */}
              <line
                x1={60}
                y1={300}
                x2={460}
                y2={300}
                stroke="hsl(var(--foreground) / 0.04)"
                strokeWidth="1"
                strokeDasharray="3 8"
              />
            </svg>

            {/* Bottom status band */}
            <div className="absolute inset-x-6 md:inset-x-10 bottom-5 flex items-center justify-between">
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground/60">
                {t("maturity.stack.footerLeft")}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] text-primary/85">
                <ArrowRight className="size-3" />
                {t("maturity.stack.footerRight")}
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
                {t(`maturity.principles.${key}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
                {t(`maturity.principles.${key}.description`)}
              </p>
            </article>
          ))}
        </div>

        {/* Maturity microblock */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent px-8 md:px-14 py-12 md:py-14">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/80">
                {t("maturity.micro.eyebrow")}
              </span>
            </div>
            <p className="mt-5 text-[20px] md:text-[24px] leading-[1.45] tracking-[-0.012em] text-foreground/90">
              {t("maturity.micro.line1")}
            </p>
            <p className="mt-3 text-[16px] md:text-[17px] leading-[1.55] text-muted-foreground">
              {t("maturity.micro.line2")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
