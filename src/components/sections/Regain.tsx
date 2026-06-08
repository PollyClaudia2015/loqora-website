import { useTranslation } from "react-i18next";
import {
  Clock,
  MessageCircle,
  Eye,
  Activity,
  Waves,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Block = { key: string; Icon: LucideIcon; metric: string };

const blocks: Block[] = [
  { key: "time", Icon: Clock, metric: "−7h / week" },
  { key: "communication", Icon: MessageCircle, metric: "1 thread" },
  { key: "visibility", Icon: Eye, metric: "1 overview" },
  { key: "bottlenecks", Icon: Activity, metric: "−42%" },
  { key: "rhythm", Icon: Waves, metric: "Calmer days" },
];

export function Regain() {
  const { t } = useTranslation();

  return (
    <section
      id="regain"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[45%] h-[55%] bg-primary/[0.035] blur-[150px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("regain.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("regain.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("regain.subtitle")}
          </p>
        </div>

        {/* Blocks grid — feature block 1 spans 2 cols on lg */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-6 gap-4">
          {blocks.map(({ key, Icon, metric }, i) => (
            <article
              key={key}
              className={`group relative glass-card rounded-2xl p-7 border-white/[0.06] bg-white/[0.015] transition-colors duration-500 hover:border-white/[0.1] hover:bg-white/[0.025] ${
                i === 0 ? "lg:col-span-6" : "lg:col-span-3"
              }`}
            >
              {/* top row */}
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.025] text-primary">
                  <Icon className="size-[18px]" />
                </span>
                <span className="text-[11px] tabular-nums text-primary/80 bg-primary/[0.08] border border-primary/15 rounded-full px-2.5 py-1">
                  {metric}
                </span>
              </div>

              <h3 className="mt-5 text-[1.15rem] font-semibold tracking-[-0.01em]">
                {t(`regain.blocks.${key}.title`)}
              </h3>
              <p className="mt-2 text-[14px] text-muted-foreground leading-[1.6]">
                {t(`regain.blocks.${key}.description`)}
              </p>

              <div className="mt-5 pt-4 border-t border-white/[0.05] flex items-center gap-2 text-[11.5px] text-muted-foreground/80">
                <span className="size-1 rounded-full bg-primary/70" />
                <span className="italic">
                  {t(`regain.blocks.${key}.feeling`)}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* "The feeling" micro statement */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent px-8 md:px-12 py-10">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-10 items-center">
            <div className="inline-flex items-center gap-2 self-start">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground/80">
                {t("regain.micro.eyebrow")}
              </span>
            </div>
            <p className="text-[18px] md:text-[20px] leading-[1.55] tracking-[-0.005em] text-foreground/90 max-w-3xl">
              {t("regain.micro.statement")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
