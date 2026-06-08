import { useTranslation } from "react-i18next";
import {
  AlertTriangle,
  PhoneCall,
  CalendarX,
  MessageSquareWarning,
  Layers,
  Check,
  CalendarCheck,
  MessageCircle,
  RefreshCw,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Item = { Icon: LucideIcon; key: string };

const beforeItems: Item[] = [
  { Icon: PhoneCall, key: "b1" },
  { Icon: CalendarX, key: "b2" },
  { Icon: MessageSquareWarning, key: "b3" },
  { Icon: Layers, key: "b4" },
  { Icon: AlertTriangle, key: "b5" },
];

const afterItems: Item[] = [
  { Icon: CalendarCheck, key: "a1" },
  { Icon: MessageCircle, key: "a2" },
  { Icon: RefreshCw, key: "a3" },
  { Icon: Check, key: "a4" },
  { Icon: Sparkles, key: "a5" },
];

export function Transformation() {
  const { t } = useTranslation();

  return (
    <section
      id="transformation"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      {/* Ambient gradient backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[40%] h-[55%] bg-destructive/[0.02] blur-[140px] rounded-full" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[40%] h-[55%] bg-primary/[0.04] blur-[140px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("transform.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("transform.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("transform.subtitle")}
          </p>
        </div>

        {/* Before / After grid */}
        <div className="mt-16 grid lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-6 items-stretch">
          {/* BEFORE */}
          <div className="relative glass-card rounded-2xl p-7 md:p-8 border-white/[0.06] bg-white/[0.015]">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/80">
                <span className="size-1.5 rounded-full bg-muted-foreground/60" />
                {t("transform.before.label")}
              </div>
              <span className="text-[11px] text-muted-foreground/60">
                {t("transform.before.tag")}
              </span>
            </div>

            <h3 className="mt-4 text-[1.35rem] font-semibold tracking-[-0.01em] text-foreground/90">
              {t("transform.before.title")}
            </h3>
            <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
              {t("transform.before.description")}
            </p>

            {/* Fragmented operational list */}
            <ul className="mt-7 space-y-2.5">
              {beforeItems.map(({ Icon, key }, i) => (
                <li
                  key={key}
                  className="group flex items-start gap-3 rounded-xl border border-white/[0.04] bg-white/[0.012] px-3.5 py-3"
                  style={{
                    transform: `translateX(${(i % 2 === 0 ? -1 : 1) * 2}px)`,
                  }}
                >
                  <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted-foreground/[0.06] text-muted-foreground/70">
                    <Icon className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-medium text-foreground/80">
                      {t(`transform.before.items.${key}.title`)}
                    </div>
                    <div className="text-[12px] text-muted-foreground/70 leading-[1.5]">
                      {t(`transform.before.items.${key}.note`)}
                    </div>
                  </div>
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-muted-foreground/40" />
                </li>
              ))}
            </ul>

            {/* Bottom stat row */}
            <div className="mt-7 grid grid-cols-3 gap-3 pt-5 border-t border-white/[0.05]">
              {(["pending", "missed", "delays"] as const).map((k) => (
                <div key={k}>
                  <div className="text-[18px] font-semibold text-foreground/80 tabular-nums">
                    {t(`transform.before.stats.${k}.value`)}
                  </div>
                  <div className="mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground/60">
                    {t(`transform.before.stats.${k}.label`)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DIVIDER / TRANSITION */}
          <div className="hidden lg:flex flex-col items-center justify-center px-2">
            <div className="h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
            <div className="my-4 inline-flex items-center justify-center size-10 rounded-full border border-white/10 bg-background/60 backdrop-blur">
              <ArrowRight className="size-4 text-primary" />
            </div>
            <div className="h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
          </div>

          {/* AFTER */}
          <div className="relative glass-card rounded-2xl p-7 md:p-8 border-primary/15 bg-gradient-to-b from-primary/[0.025] to-transparent">
            {/* subtle accent glow */}
            <div
              className="absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
              aria-hidden
            />

            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.18em] text-primary/80">
                <span className="size-1.5 rounded-full bg-primary" />
                {t("transform.after.label")}
              </div>
              <span className="text-[11px] text-primary/70">
                {t("transform.after.tag")}
              </span>
            </div>

            <h3 className="mt-4 text-[1.35rem] font-semibold tracking-[-0.01em]">
              {t("transform.after.title")}
            </h3>
            <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
              {t("transform.after.description")}
            </p>

            {/* Synchronized operational list */}
            <ul className="mt-7 space-y-2.5">
              {afterItems.map(({ Icon, key }) => (
                <li
                  key={key}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3"
                >
                  <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-medium text-foreground">
                      {t(`transform.after.items.${key}.title`)}
                    </div>
                    <div className="text-[12px] text-muted-foreground leading-[1.5]">
                      {t(`transform.after.items.${key}.note`)}
                    </div>
                  </div>
                  <span className="mt-1.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Check className="size-2.5" />
                  </span>
                </li>
              ))}
            </ul>

            {/* Bottom stat row */}
            <div className="mt-7 grid grid-cols-3 gap-3 pt-5 border-t border-white/[0.06]">
              {(["confirmed", "saved", "clarity"] as const).map((k) => (
                <div key={k}>
                  <div className="text-[18px] font-semibold text-foreground tabular-nums">
                    {t(`transform.after.stats.${k}.value`)}
                  </div>
                  <div className="mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground/70">
                    {t(`transform.after.stats.${k}.label`)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Closing operational moments */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(["m1", "m2", "m3", "m4"] as const).map((k) => (
            <div
              key={k}
              className="rounded-xl border border-white/[0.06] bg-white/[0.015] px-4 py-3.5 flex items-center gap-3"
            >
              <span className="inline-flex size-6 items-center justify-center rounded-md bg-primary/12 text-primary">
                <Check className="size-3" />
              </span>
              <span className="text-[12.5px] text-muted-foreground leading-snug">
                {t(`transform.moments.${k}`)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
