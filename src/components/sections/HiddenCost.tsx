import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";

const cardKeys = ["c1", "c2", "c3", "c4"] as const;

export function HiddenCost() {
  const { t } = useTranslation();

  return (
    <section
      id="hidden-cost"
      className="relative section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[40%] h-[55%] bg-muted-foreground/[0.02] blur-[140px] rounded-full" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[40%] h-[55%] bg-primary/[0.04] blur-[140px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary/80" />
            {t("hidden.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("hidden.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl whitespace-pre-line">
            {t("hidden.subtitle")}
          </p>
        </div>

        {/* Transformation grid */}
        <div className="mt-14 grid md:grid-cols-2 gap-4">
          {cardKeys.map((key) => (
            <article
              key={key}
              className="relative glass-card rounded-2xl p-7 md:p-8 border-white/[0.06] bg-white/[0.012] overflow-hidden"
            >
              {/* accent top line */}
              <div
                className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
                aria-hidden
              />

              <div className="relative">
                {/* Before / arrow / After labels */}
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
                    {t("hidden.beforeLabel")}
                  </span>
                  <span className="inline-flex items-center justify-center size-6 rounded-full border border-primary/25 bg-primary/[0.08] text-primary">
                    <ArrowRight className="size-3" />
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-primary/80">
                    {t("hidden.afterLabel")}
                  </span>
                </div>

                {/* Before / After rows */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-4 sm:gap-5 items-start">
                  <p className="text-[14px] text-muted-foreground/85 leading-[1.6]">
                    {t(`hidden.cards.${key}.before`)}
                  </p>
                  <span
                    className="hidden sm:block self-stretch w-px bg-gradient-to-b from-transparent via-white/10 to-transparent"
                    aria-hidden
                  />
                  <p className="text-[14px] text-foreground/90 leading-[1.6] font-medium">
                    {t(`hidden.cards.${key}.after`)}
                  </p>
                </div>

                {/* Result tag */}
                <div className="mt-7 pt-5 border-t border-white/[0.05] flex items-center justify-between gap-3">
                  <div className="h-1 flex-1 rounded-full bg-gradient-to-r from-primary/40 via-primary/20 to-transparent" />
                  <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1 text-[11px] font-medium tracking-[0.04em] text-primary/90">
                    <span className="size-1.5 rounded-full bg-primary/80" />
                    {t(`hidden.cards.${key}.result`)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
