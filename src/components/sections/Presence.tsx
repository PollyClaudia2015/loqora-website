import { useTranslation } from "react-i18next";
import {
  Waves,
  Activity,
  Eye,
  Sparkles,
  Sun,
  CloudSun,
  Sunset,
  Moon,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Principle = { key: string; Icon: LucideIcon };

const principles: Principle[] = [
  { key: "stress", Icon: Waves },
  { key: "rhythm", Icon: Activity },
  { key: "coordination", Icon: Eye },
  { key: "continuity", Icon: Sparkles },
];

const dayMoments = [
  { Icon: Sun, key: "morning" },
  { Icon: CloudSun, key: "midday" },
  { Icon: Sunset, key: "afternoon" },
  { Icon: Moon, key: "evening" },
];

export function Presence() {
  const { t } = useTranslation();

  return (
    <section
      id="presence"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[70%] h-[55%] bg-primary/[0.035] blur-[200px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("presence.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("presence.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("presence.subtitle")}
          </p>
        </div>

        {/* Atmospheric operational pulse visual */}
        <div className="mt-14 relative glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden">
          {/* Top metric bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 md:px-8 py-5 border-b border-white/[0.05]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-7 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-primary">
                <Activity className="size-3.5" />
              </span>
              <div>
                <div className="text-[12.5px] font-medium tracking-[-0.005em]">
                  {t("presence.atmos.title")}
                </div>
                <div className="text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground/70">
                  {t("presence.atmos.subtitle")}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-5">
              {(["calm", "sync", "load"] as const).map((k) => (
                <div key={k} className="flex items-center gap-2">
                  <span
                    className={`size-1.5 rounded-full ${
                      k === "load" ? "bg-amber-400/80" : "bg-emerald-400/80"
                    } ${k === "sync" ? "animate-pulse" : ""}`}
                  />
                  <span className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/80">
                    {t(`presence.atmos.metrics.${k}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pulse wave atmosphere */}
          <div className="relative h-[280px] md:h-[340px]">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.025] to-transparent" />

            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 1200 340"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="pulseFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0.22)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
                </linearGradient>
                <linearGradient id="pulseStroke" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0)" />
                  <stop offset="50%" stopColor="hsl(var(--primary) / 0.7)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
                </linearGradient>
              </defs>

              {/* Faint grid */}
              {[0.25, 0.5, 0.75].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={340 * y}
                  x2="1200"
                  y2={340 * y}
                  stroke="hsl(var(--foreground) / 0.04)"
                  strokeDasharray="2 8"
                />
              ))}

              {/* Filled pulse area */}
              <path
                d="M0 200 C 120 180, 180 160, 260 165 C 340 170, 380 130, 460 132 C 540 134, 600 175, 680 172 C 760 169, 820 140, 900 145 C 980 150, 1050 175, 1200 168 L 1200 340 L 0 340 Z"
                fill="url(#pulseFill)"
              />
              {/* Pulse line */}
              <path
                d="M0 200 C 120 180, 180 160, 260 165 C 340 170, 380 130, 460 132 C 540 134, 600 175, 680 172 C 760 169, 820 140, 900 145 C 980 150, 1050 175, 1200 168"
                stroke="url(#pulseStroke)"
                strokeWidth="1.6"
                fill="none"
              />

              {/* Secondary calmer line */}
              <path
                d="M0 230 C 200 225, 320 235, 500 228 C 680 222, 800 240, 1000 232 C 1100 228, 1150 230, 1200 230"
                stroke="hsl(var(--foreground) / 0.08)"
                strokeWidth="1"
                strokeDasharray="3 6"
                fill="none"
              />
            </svg>

            {/* Day moment markers */}
            <div className="absolute inset-x-6 md:inset-x-10 bottom-6 flex items-end justify-between">
              {dayMoments.map(({ Icon, key }, i) => (
                <div
                  key={key}
                  className="flex flex-col items-center gap-2"
                  style={{ transform: `translateY(${[2, -4, 0, 4][i]}px)` }}
                >
                  <span className="inline-flex size-9 items-center justify-center rounded-xl border border-white/10 bg-background/70 backdrop-blur-md text-primary/85">
                    <Icon className="size-[15px]" />
                  </span>
                  <div className="text-center">
                    <div className="text-[11px] font-medium tracking-[-0.005em]">
                      {t(`presence.day.${key}.label`)}
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground/65">
                      {t(`presence.day.${key}.note`)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer band */}
          <div className="flex items-center justify-between px-6 md:px-8 py-3.5 border-t border-white/[0.05] bg-white/[0.01]">
            <span className="text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground/70">
              {t("presence.atmos.footer.left")}
            </span>
            <span className="text-[10.5px] uppercase tracking-[0.2em] text-primary/85">
              {t("presence.atmos.footer.right")}
            </span>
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
                {t(`presence.principles.${key}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
                {t(`presence.principles.${key}.description`)}
              </p>
            </article>
          ))}
        </div>

        {/* Atmospheric microblock */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent px-8 md:px-14 py-12 md:py-14">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/80">
                {t("presence.micro.eyebrow")}
              </span>
            </div>
            <p className="mt-5 text-[20px] md:text-[24px] leading-[1.45] tracking-[-0.012em] text-foreground/90">
              {t("presence.micro.line1")}
            </p>
            <p className="mt-3 text-[16px] md:text-[17px] leading-[1.55] text-muted-foreground">
              {t("presence.micro.line2")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
