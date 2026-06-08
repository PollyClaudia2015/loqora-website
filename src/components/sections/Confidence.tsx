import { useTranslation } from "react-i18next";
import {
  ShieldCheck,
  GitBranch,
  Eye,
  MessageSquare,
  LayoutGrid,
  CheckCircle2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Principle = { key: string; Icon: LucideIcon };

const principles: Principle[] = [
  { key: "reliable", Icon: GitBranch },
  { key: "visibility", Icon: Eye },
  { key: "communication", Icon: MessageSquare },
  { key: "structure", Icon: LayoutGrid },
];

const reliabilityMetrics = [
  { key: "uptime", value: "99.98%" },
  { key: "sync", value: "Live" },
  { key: "delivery", value: "On time" },
  { key: "errors", value: "0 today" },
];

const pillars = [
  { key: "p1", height: 78 },
  { key: "p2", height: 92 },
  { key: "p3", height: 84 },
  { key: "p4", height: 96 },
  { key: "p5", height: 88 },
];

export function Confidence() {
  const { t } = useTranslation();

  return (
    <section
      id="confidence"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute bottom-0 left-1/3 w-[55%] h-[55%] bg-primary/[0.035] blur-[200px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("confidence.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("confidence.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("confidence.subtitle")}
          </p>
        </div>

        {/* Reliability visual */}
        <div className="mt-14 grid lg:grid-cols-[1fr_1.3fr] gap-5">
          {/* LEFT — Reliability core */}
          <div className="glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden p-6 md:p-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-3.5 text-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground/85">
                {t("confidence.core.eyebrow")}
              </span>
            </div>
            <div className="mt-1.5 text-[13.5px] font-medium tracking-[-0.005em]">
              {t("confidence.core.title")}
            </div>

            {/* Reliability ring */}
            <div className="relative mt-6 mx-auto w-[200px] h-[200px]">
              <svg
                viewBox="0 0 200 200"
                className="absolute inset-0 w-full h-full -rotate-90"
                aria-hidden
              >
                <defs>
                  <linearGradient id="ringStroke" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary) / 0.85)" />
                    <stop offset="100%" stopColor="hsl(var(--primary) / 0.35)" />
                  </linearGradient>
                </defs>
                <circle
                  cx="100"
                  cy="100"
                  r="84"
                  stroke="hsl(var(--foreground) / 0.06)"
                  strokeWidth="6"
                  fill="none"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="84"
                  stroke="url(#ringStroke)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 84 * 0.97} ${2 * Math.PI * 84}`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground/70">
                  {t("confidence.core.metric")}
                </div>
                <div className="mt-1 text-[2.4rem] font-semibold tracking-[-0.025em] tabular-nums">
                  97
                  <span className="text-primary/90">%</span>
                </div>
                <div className="text-[10.5px] uppercase tracking-[0.18em] text-emerald-400/85 flex items-center gap-1.5 mt-0.5">
                  <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
                  {t("confidence.core.status")}
                </div>
              </div>
            </div>

            <p className="mt-5 text-[12.5px] text-muted-foreground/85 leading-[1.6] text-center max-w-xs mx-auto">
              {t("confidence.core.caption")}
            </p>
          </div>

          {/* RIGHT — Reliability metrics + stability pillars */}
          <div className="glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 md:px-8 py-4 border-b border-white/[0.05]">
              <div>
                <div className="text-[12.5px] font-medium tracking-[-0.005em]">
                  {t("confidence.metrics.title")}
                </div>
                <div className="text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground/70">
                  {t("confidence.metrics.subtitle")}
                </div>
              </div>
              <span className="text-[10.5px] uppercase tracking-[0.18em] text-primary/85">
                {t("confidence.metrics.footer")}
              </span>
            </div>

            {/* Metrics grid */}
            <div className="grid grid-cols-2 gap-px bg-white/[0.04]">
              {reliabilityMetrics.map((m) => (
                <div
                  key={m.key}
                  className="bg-background/50 px-6 py-5"
                >
                  <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
                    {t(`confidence.metrics.${m.key}.label`)}
                  </div>
                  <div className="mt-1.5 text-[18px] font-semibold tracking-[-0.015em] tabular-nums">
                    {m.value}
                  </div>
                  <div className="mt-1 text-[11px] text-muted-foreground/75">
                    {t(`confidence.metrics.${m.key}.note`)}
                  </div>
                </div>
              ))}
            </div>

            {/* Stability pillars */}
            <div className="px-6 md:px-8 py-6 flex-1">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/80">
                  {t("confidence.stability.title")}
                </span>
                <span className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/60">
                  {t("confidence.stability.range")}
                </span>
              </div>
              <div className="flex items-end justify-between gap-3 h-[110px]">
                {pillars.map((p, i) => (
                  <div
                    key={p.key}
                    className="flex-1 flex flex-col items-center gap-2"
                  >
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-primary/35 to-primary/10 border-t border-primary/30 relative overflow-hidden"
                      style={{ height: `${p.height}%` }}
                    >
                      <div className="absolute inset-x-0 top-0 h-px bg-primary/60" />
                    </div>
                    <span className="text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground/65">
                      {t(`confidence.stability.days.d${i + 1}`)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between px-6 md:px-8 py-3.5 border-t border-white/[0.05] bg-white/[0.01]">
              <span className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/75">
                <CheckCircle2 className="size-3 text-emerald-400/85" />
                {t("confidence.stability.footerLeft")}
              </span>
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-primary/85">
                {t("confidence.stability.footerRight")}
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
                {t(`confidence.principles.${key}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
                {t(`confidence.principles.${key}.description`)}
              </p>
            </article>
          ))}
        </div>

        {/* Confidence microblock */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent px-8 md:px-14 py-12 md:py-14">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/80">
                {t("confidence.micro.eyebrow")}
              </span>
            </div>
            <p className="mt-5 text-[20px] md:text-[24px] leading-[1.45] tracking-[-0.012em] text-foreground/90">
              {t("confidence.micro.line1")}
            </p>
            <p className="mt-3 text-[16px] md:text-[17px] leading-[1.55] text-muted-foreground">
              {t("confidence.micro.line2")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
