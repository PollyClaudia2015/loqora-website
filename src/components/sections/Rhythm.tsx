import { useTranslation } from "react-i18next";
import {
  Activity,
  GitBranch,
  MessageCircle,
  Waves,
  Calendar,
  Bell,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Principle = { key: string; Icon: LucideIcon };

const principles: Principle[] = [
  { key: "interruptions", Icon: Activity },
  { key: "flow", Icon: GitBranch },
  { key: "communication", Icon: MessageCircle },
  { key: "tempo", Icon: Waves },
];

const beats = [
  { time: "09:00", Icon: Calendar, key: "b1" },
  { time: "10:30", Icon: Bell, key: "b2" },
  { time: "12:15", Icon: MessageCircle, key: "b3" },
  { time: "14:00", Icon: CheckCircle2, key: "b4" },
  { time: "16:30", Icon: RefreshCw, key: "b5" },
  { time: "18:00", Icon: CheckCircle2, key: "b6" },
];

export function Rhythm() {
  const { t } = useTranslation();

  return (
    <section
      id="rhythm"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[70%] h-[40%] bg-primary/[0.035] blur-[160px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary animate-pulse" />
            {t("rhythm.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("rhythm.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("rhythm.subtitle")}
          </p>
        </div>

        {/* Operational flow visualization */}
        <div className="mt-14 relative glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.018] to-transparent overflow-hidden">
          {/* top accent */}
          <div
            className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />

          <div className="px-6 md:px-10 py-9 md:py-11">
            {/* header row */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/80">
                  {t("rhythm.flow.label")}
                </div>
                <div className="mt-1 text-[15px] font-medium text-foreground/90">
                  {t("rhythm.flow.title")}
                </div>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] uppercase tracking-[0.14em] text-primary/80">
                <span className="size-1.5 rounded-full bg-primary animate-pulse" />
                {t("rhythm.flow.live")}
              </div>
            </div>

            {/* SVG wave + beats */}
            <div className="relative mt-8 h-[180px] md:h-[200px]">
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 1000 200"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden
              >
                <defs>
                  <linearGradient id="waveStroke" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="hsl(var(--primary) / 0)" />
                    <stop offset="20%" stopColor="hsl(var(--primary) / 0.55)" />
                    <stop offset="80%" stopColor="hsl(var(--primary) / 0.55)" />
                    <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
                  </linearGradient>
                  <linearGradient id="waveFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary) / 0.18)" />
                    <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
                  </linearGradient>
                </defs>

                {/* horizontal guide */}
                <line
                  x1="0"
                  y1="100"
                  x2="1000"
                  y2="100"
                  stroke="hsl(var(--foreground) / 0.06)"
                  strokeDasharray="3 6"
                  strokeWidth="1"
                />

                {/* fill below curve */}
                <path
                  d="M0,140 C150,60 250,150 400,100 C550,55 700,140 850,90 C920,68 970,100 1000,90 L1000,200 L0,200 Z"
                  fill="url(#waveFill)"
                />
                {/* main curve */}
                <path
                  d="M0,140 C150,60 250,150 400,100 C550,55 700,140 850,90 C920,68 970,100 1000,90"
                  stroke="url(#waveStroke)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>

              {/* beat nodes */}
              <div className="absolute inset-0 grid grid-cols-6">
                {beats.map(({ time, Icon, key }, i) => (
                  <div
                    key={key}
                    className="relative flex flex-col items-center justify-end pb-1"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-primary/20 blur-md" />
                      <div className="relative inline-flex size-9 items-center justify-center rounded-full border border-primary/25 bg-background/80 backdrop-blur-md text-primary">
                        <Icon className="size-[14px]" />
                      </div>
                    </div>
                    <div className="mt-2 text-[10px] tabular-nums text-muted-foreground/80">
                      {time}
                    </div>
                    <div className="mt-0.5 text-[9.5px] uppercase tracking-[0.12em] text-muted-foreground/60 text-center px-1 max-w-[80px] leading-tight">
                      {t(`rhythm.beats.${key}`)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* footer status row */}
            <div className="mt-8 pt-6 border-t border-white/[0.05] grid grid-cols-2 md:grid-cols-4 gap-4">
              {(["synced", "confirmed", "pending", "load"] as const).map((k) => (
                <div key={k}>
                  <div className="text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground/60">
                    {t(`rhythm.stats.${k}.label`)}
                  </div>
                  <div className="mt-1 text-[16px] font-semibold tabular-nums text-foreground/90">
                    {t(`rhythm.stats.${k}.value`)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Rhythm principles */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {principles.map(({ key, Icon }) => (
            <article
              key={key}
              className="group relative glass-card rounded-2xl p-6 border-white/[0.06] bg-white/[0.015] transition-colors duration-500 hover:border-white/[0.1] hover:bg-white/[0.025]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary">
                  <Icon className="size-4" />
                </span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground/60">
                  {t(`rhythm.principles.${key}.tag`)}
                </span>
              </div>
              <h3 className="mt-5 text-[1.05rem] font-semibold tracking-[-0.01em]">
                {t(`rhythm.principles.${key}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
                {t(`rhythm.principles.${key}.description`)}
              </p>
              <div className="mt-4 pt-3 border-t border-white/[0.05] text-[11.5px] text-muted-foreground/80 italic">
                {t(`rhythm.principles.${key}.feeling`)}
              </div>
            </article>
          ))}
        </div>

        {/* Premium micro statement */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent px-8 md:px-12 py-10">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="flex items-start gap-4 md:gap-6">
            <span className="mt-2 h-10 w-px bg-gradient-to-b from-primary/60 to-transparent shrink-0" />
            <p className="text-[18px] md:text-[20px] leading-[1.55] tracking-[-0.005em] text-foreground/90 max-w-3xl">
              {t("rhythm.micro")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
