import { useTranslation } from "react-i18next";
import {
  Clock,
  CalendarCheck,
  Eye,
  ShieldCheck,
  Activity,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Principle = { key: string; Icon: LucideIcon };

const principles: Principle[] = [
  { key: "timing", Icon: Clock },
  { key: "scheduling", Icon: CalendarCheck },
  { key: "visibility", Icon: Eye },
  { key: "continuity", Icon: ShieldCheck },
];

const signalBars = [
  { key: "communication", y: 90, width: 340 },
  { key: "scheduling", y: 155, width: 300 },
  { key: "visibility", y: 220, width: 380 },
  { key: "continuity", y: 285, width: 260 },
];

export function Reliability() {
  const { t } = useTranslation();

  return (
    <section
      id="reliability"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-0 left-1/4 w-[45%] h-[50%] bg-primary/[0.03] blur-[200px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("reliability.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("reliability.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("reliability.subtitle")}
          </p>
        </div>

        {/* Reliability signals visual */}
        <div className="mt-14 glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 md:px-8 py-5 border-b border-white/[0.05]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-7 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-primary">
                <Activity className="size-3.5" />
              </span>
              <div>
                <div className="text-[12.5px] font-medium tracking-[-0.005em]">
                  {t("reliability.signals.title")}
                </div>
                <div className="text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground/70">
                  {t("reliability.signals.subtitle")}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-5">
              {(["stable", "consistent", "reliable"] as const).map((k) => (
                <div key={k} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
                  <span className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/80">
                    {t(`reliability.signals.status.${k}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Reliability waveform diagram */}
          <div className="relative h-[360px] md:h-[400px]">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 480 400"
              preserveAspectRatio="xMidYMid meet"
              fill="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="relBar" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0.18)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0.04)" />
                </linearGradient>
                <linearGradient id="relActive" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0.5)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0.1)" />
                </linearGradient>
              </defs>

              {/* Signal bars */}
              {signalBars.map((bar, i) => (
                <g key={bar.key}>
                  {/* Bar track */}
                  <rect
                    x={60}
                    y={bar.y - 16}
                    width={400}
                    height={32}
                    rx={8}
                    fill="hsl(var(--background) / 0.3)"
                    stroke="hsl(var(--foreground) / 0.05)"
                    strokeWidth="1"
                  />
                  {/* Active signal */}
                  <rect
                    x={60}
                    y={bar.y - 16}
                    width={bar.width}
                    height={32}
                    rx={8}
                    fill="url(#relBar)"
                  />
                  {/* Active accent line */}
                  <line
                    x1={70}
                    y1={bar.y - 6}
                    x2={60 + bar.width - 10}
                    y2={bar.y - 6}
                    stroke="hsl(var(--primary) / 0.35)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  {/* Label */}
                  <text
                    x={70}
                    y={bar.y + 4}
                    fill="hsl(var(--foreground) / 0.85)"
                    fontSize="10"
                    fontWeight="500"
                    fontFamily="var(--font-sans)"
                  >
                    {t(`reliability.signals.bars.${bar.key}.label`)}
                  </text>
                  {/* Status dot */}
                  <circle
                    cx={60 + bar.width + 16}
                    cy={bar.y}
                    r="4"
                    fill="hsl(var(--primary) / 0.7)"
                  >
                    <animate
                      attributeName="opacity"
                      values="0.4;1;0.4"
                      dur={`${2 + i * 0.3}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                  {/* Status label */}
                  <text
                    x={60 + bar.width + 28}
                    y={bar.y + 3}
                    fill="hsl(var(--muted-foreground) / 0.6)"
                    fontSize="9"
                    letterSpacing="0.5"
                    fontFamily="var(--font-sans)"
                  >
                    {t(`reliability.signals.bars.${bar.key}.status`)}
                  </text>
                </g>
              ))}

              {/* Subtle baseline */}
              <line
                x1={40}
                y1={340}
                x2={440}
                y2={340}
                stroke="hsl(var(--foreground) / 0.04)"
                strokeWidth="1"
                strokeDasharray="3 8"
              />
            </svg>

            {/* Bottom status band */}
            <div className="absolute inset-x-6 md:inset-x-10 bottom-5 flex items-center justify-between">
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground/60">
                {t("reliability.signals.footerLeft")}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] text-primary/85">
                <ArrowRight className="size-3" />
                {t("reliability.signals.footerRight")}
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
                {t(`reliability.principles.${key}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
                {t(`reliability.principles.${key}.description`)}
              </p>
            </article>
          ))}
        </div>

        {/* Reliability microblock */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent px-8 md:px-14 py-12 md:py-14">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/80">
                {t("reliability.micro.eyebrow")}
              </span>
            </div>
            <p className="mt-5 text-[20px] md:text-[24px] leading-[1.45] tracking-[-0.012em] text-foreground/90">
              {t("reliability.micro.line1")}
            </p>
            <p className="mt-3 text-[16px] md:text-[17px] leading-[1.55] text-muted-foreground">
              {t("reliability.micro.line2")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
