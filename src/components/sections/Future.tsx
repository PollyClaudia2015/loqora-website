import { useTranslation } from "react-i18next";
import {
  Infinity as InfinityIcon,
  GitMerge,
  Waves,
  HeartHandshake,
  CheckCircle2,
  Calendar,
  MessageCircle,
  Bell,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Principle = { key: string; Icon: LucideIcon };

const principles: Principle[] = [
  { key: "continuity", Icon: InfinityIcon },
  { key: "coordination", Icon: GitMerge },
  { key: "calm", Icon: Waves },
  { key: "human", Icon: HeartHandshake },
];

const layers = [
  { Icon: Calendar, key: "l1" },
  { Icon: MessageCircle, key: "l2" },
  { Icon: Bell, key: "l3" },
  { Icon: CheckCircle2, key: "l4" },
];

export function Future() {
  const { t } = useTranslation();

  return (
    <section
      id="future"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[60%] bg-primary/[0.04] blur-[180px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("future.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("future.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("future.subtitle")}
          </p>
        </div>

        {/* Premium horizon visual */}
        <div className="mt-14 relative glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.018] to-transparent overflow-hidden">
          <div className="relative h-[340px] md:h-[400px]">
            {/* Horizon gradient bands */}
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-primary/[0.06] to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background/40 to-transparent" />

            {/* Concentric horizon arcs (subtle) */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 1200 400"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="arcStroke" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0)" />
                  <stop offset="50%" stopColor="hsl(var(--primary) / 0.4)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
                </linearGradient>
              </defs>
              {[
                { cx: 600, cy: 600, r: 360 },
                { cx: 600, cy: 660, r: 460 },
                { cx: 600, cy: 720, r: 560 },
              ].map((c, i) => (
                <circle
                  key={i}
                  cx={c.cx}
                  cy={c.cy}
                  r={c.r}
                  stroke="url(#arcStroke)"
                  strokeWidth="1"
                  fill="none"
                />
              ))}
              {/* horizon line */}
              <line
                x1="0"
                y1="240"
                x2="1200"
                y2="240"
                stroke="hsl(var(--foreground) / 0.06)"
                strokeDasharray="2 6"
              />
            </svg>

            {/* Center sun / core */}
            <div className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="absolute -inset-6 rounded-full bg-primary/15 blur-2xl" />
                <div className="relative flex items-center justify-center size-20 md:size-24 rounded-full border border-primary/30 bg-gradient-to-b from-primary/20 to-background/70 backdrop-blur-xl">
                  <div className="text-center">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-primary/80">
                      {t("future.core.label")}
                    </div>
                    <div className="mt-0.5 text-[13px] font-semibold tracking-[-0.01em]">
                      LOQORA®
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating workflow chips along the horizon */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3 md:gap-4">
              {layers.map(({ Icon, key }, i) => (
                <div
                  key={key}
                  className="flex flex-col items-center gap-1.5"
                  style={{ transform: `translateY(${[0, -8, -4, 2][i]}px)` }}
                >
                  <div className="inline-flex size-9 md:size-10 items-center justify-center rounded-xl border border-white/10 bg-background/70 backdrop-blur-md text-primary/90">
                    <Icon className="size-[15px]" />
                  </div>
                  <span className="text-[9.5px] uppercase tracking-[0.12em] text-muted-foreground/70 whitespace-nowrap">
                    {t(`future.layers.${key}`)}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom caption */}
            <div className="absolute bottom-3 left-0 right-0 text-center">
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/60">
                {t("future.caption")}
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
                {t(`future.principles.${key}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
                {t(`future.principles.${key}.description`)}
              </p>
            </article>
          ))}
        </div>

        {/* Vision microblock */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent px-8 md:px-14 py-12 md:py-14">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/80">
                {t("future.vision.eyebrow")}
              </span>
            </div>
            <p className="mt-5 text-[20px] md:text-[24px] leading-[1.45] tracking-[-0.012em] text-foreground/90">
              {t("future.vision.line1")}
            </p>
            <p className="mt-3 text-[16px] md:text-[17px] leading-[1.55] text-muted-foreground">
              {t("future.vision.line2")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
