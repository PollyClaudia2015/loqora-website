import { useTranslation } from "react-i18next";
import {
  Check,
  MessageCircle,
  Star,
  CalendarCheck,
  UtensilsCrossed,
  KeyRound,
  ArrowRight,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const STEP1_ICONS = [CalendarCheck, UtensilsCrossed, KeyRound];

export function CustomerExperienceLayer() {
  const { t } = useTranslation();
  const step1Items = t("cxLayer.step1.items", { returnObjects: true }) as string[];
  const metrics = t("cxLayer.step4.metrics", { returnObjects: true }) as { v: string; l: string }[];
  const trendIndex = new Set([2, 3]);

  return (
    <section
      id="customer-experience-layer"
      className="py-14 md:py-20 relative scroll-mt-4"
      aria-labelledby="cxl-title"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(80% 50% at 50% 0%, rgba(30,50,110,0.20), transparent 60%), radial-gradient(60% 40% at 50% 100%, rgba(20,40,80,0.14), transparent 60%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-xs text-primary font-semibold uppercase [letter-spacing:0.12em]">
            <span
              className="size-1.5 rounded-full bg-[#B8FF6A] shadow-[0_0_6px_rgba(184,255,106,0.55)]"
              aria-hidden
            />
            {t("cxLayer.eyebrow")}
          </div>

          <h2
            id="cxl-title"
            className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]"
          >
            {t("cxLayer.titleA")}{" "}
            <span className="text-foreground/70">{t("cxLayer.titleB")}</span>
          </h2>

          <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {t("cxLayer.subtitle")}
          </p>

          <p className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary/80">
            <Sparkles className="size-3" />
            {t("cxLayer.kicker")}
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-4 gap-5 items-stretch relative">
          <article className="glass-card rounded-2xl p-5 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary/90">
                {t("cxLayer.step1.step")}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-primary/15 text-primary border-primary/30">
                <Check className="size-2.5" />
                {t("cxLayer.step1.tag")}
              </span>
            </div>
            <div className="text-sm font-semibold mb-3">{t("cxLayer.step1.title")}</div>
            <ul className="space-y-2">
              {step1Items.map((label, i) => {
                const Icon = STEP1_ICONS[i] ?? CalendarCheck;
                return (
                  <li
                    key={label}
                    className="flex items-center gap-2.5 rounded-lg bg-white/[0.03] border border-white/5 px-3 py-2"
                  >
                    <div className="size-7 rounded-md bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0">
                      <Icon className="size-3.5 text-primary" />
                    </div>
                    <span className="text-[12px] text-foreground/85 leading-tight">{label}</span>
                  </li>
                );
              })}
            </ul>
          </article>

          <article className="glass-card rounded-2xl p-5 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary/90">
                {t("cxLayer.step2.step")}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-white/5 text-foreground/75 border-white/10">
                <MessageCircle className="size-2.5" />
                {t("cxLayer.step2.tag")}
              </span>
            </div>
            <div className="text-sm font-semibold mb-3">{t("cxLayer.step2.title")}</div>
            <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
              <div className="text-[11.5px] leading-relaxed text-foreground/85 whitespace-pre-line">
                {t("cxLayer.step2.body")}
              </div>
              <div className="mt-3 flex items-center gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-4 text-primary fill-primary" />
                ))}
              </div>
            </div>
            <div className="mt-3 text-[10.5px] text-muted-foreground">
              {t("cxLayer.step2.note")}
            </div>
          </article>

          <article className="glass-card rounded-2xl p-5 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary/90">
                {t("cxLayer.step3.step")}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-primary/15 text-primary border-primary/30">
                <Check className="size-2.5" />
                {t("cxLayer.step3.tag")}
              </span>
            </div>
            <div className="text-sm font-semibold mb-3">{t("cxLayer.step3.title")}</div>
            <div className="rounded-xl bg-white/[0.03] border border-white/5 p-4">
              <div className="flex items-end justify-between mb-2">
                <div className="text-2xl font-semibold tracking-tight">
                  4.8<span className="text-sm text-muted-foreground">/5</span>
                </div>
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-3 text-primary fill-primary" />
                  ))}
                </div>
              </div>
              <div className="text-[11.5px] leading-relaxed text-foreground/80 italic">
                “{t("cxLayer.step3.quote")}”
              </div>
            </div>
          </article>

          <article className="glass-card rounded-2xl p-5 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary/90">
                {t("cxLayer.step4.step")}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-primary/15 text-primary border-primary/30">
                <TrendingUp className="size-2.5" />
                {t("cxLayer.step4.tag")}
              </span>
            </div>
            <div className="text-sm font-semibold mb-3">{t("cxLayer.step4.title")}</div>
            <div className="grid grid-cols-2 gap-2">
              {metrics.map((m, i) => (
                <div key={m.l} className="rounded-lg border border-white/10 bg-white/[0.02] p-2.5">
                  <div
                    className={`text-base font-semibold tracking-tight ${
                      trendIndex.has(i) ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {m.v}
                  </div>
                  <div className="text-[9.5px] text-muted-foreground mt-0.5 leading-tight">
                    {m.l}
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="mt-12 rounded-2xl border border-primary/25 bg-primary/[0.04] p-6 md:p-8 relative overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-60"
            style={{
              background:
                "radial-gradient(60% 80% at 100% 0%, rgba(167,223,90,0.08), transparent 60%)",
            }}
          />
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary mb-2">
                <ArrowRight className="size-3" />
                {t("cxLayer.final.kicker")}
              </div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-snug">
                {t("cxLayer.final.title")}
              </h3>
              <p className="mt-2 text-sm md:text-[15px] text-muted-foreground leading-relaxed">
                {t("cxLayer.final.body")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
