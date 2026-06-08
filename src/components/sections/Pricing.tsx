import { useTranslation } from "react-i18next";
import { SectionHeader } from "./Problem";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  Workflow,
  Layers,
  ArrowRight,
  Calendar,
  Check,
  Zap,
  TrendingDown,
  Users,
  Eye,
  Activity,
  ArrowUpRight,
} from "lucide-react";

type Tier = {
  name: string;
  audienceLabel: string;
  audience: string;
  summary: string;
  focus: string[];
  cta: string;
};

const tierIcons = [Sparkles, Workflow, Layers];
const comparisonIcons = [Zap, TrendingDown, Users, Sparkles, Eye, Activity];

export function Pricing() {
  const { t } = useTranslation();
  const tiers = t("pricing.tiers", { returnObjects: true }) as Tier[];
  const comparison = t("pricing.comparison", { returnObjects: true }) as {
    label: string;
    items: string[];
  };
  const cta = t("pricing.cta", { returnObjects: true }) as {
    eyebrow: string;
    title: string;
    subtitle: string;
    button: string;
    note: string;
  };

  return (
    <section id="pricing" className="py-16 md:py-24 relative overflow-hidden">
      {/* Ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[70%] h-[60%] bg-primary/[0.05] blur-[180px] rounded-full" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow={t("pricing.eyebrow")}
          title={t("pricing.title")}
          subtitle={t("pricing.subtitle")}
        />

        {/* Operational tier cards */}
        <div className="mt-16 grid md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {tiers.map((tier, i) => {
            const Icon = tierIcons[i];
            const featured = i === 1;
            return (
              <article
                key={tier.name}
                className={`relative flex flex-col rounded-2xl p-7 md:p-8 transition-all duration-300 hover:-translate-y-0.5 ${
                  featured
                    ? "border border-primary/30 bg-gradient-to-b from-primary/[0.10] via-primary/[0.04] to-transparent backdrop-blur-xl shadow-[0_30px_80px_-30px_oklch(0.55_0.18_220/0.45)]"
                    : "glass-card hover:border-primary/25"
                }`}
              >
                {featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-background/80 backdrop-blur px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                    <span className="size-1.5 rounded-full bg-primary animate-pulse" />
                    {t("pricing.mostChosen")}
                  </span>
                )}

                {/* Tier header */}
                <div className="flex items-center gap-3">
                  <div
                    className={`size-11 rounded-xl flex items-center justify-center border ${
                      featured
                        ? "bg-primary/15 border-primary/35"
                        : "bg-primary/10 border-primary/20"
                    }`}
                  >
                    <Icon className="size-5 text-primary" strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/80">
                      Tier {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="text-[17px] font-semibold tracking-tight leading-tight">
                      {tier.name}
                    </h3>
                  </div>
                </div>

                {/* Audience */}
                <div className="mt-6 rounded-xl border border-white/[0.05] bg-white/[0.012] px-4 py-3">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/70">
                    {tier.audienceLabel}
                  </div>
                  <div className="mt-1 text-[13px] text-foreground/85 leading-snug">
                    {tier.audience}
                  </div>
                </div>

                {/* Summary */}
                <p className="mt-5 text-[14px] text-muted-foreground leading-relaxed">
                  {tier.summary}
                </p>

                {/* Focus bullets */}
                <ul className="mt-5 space-y-2.5 flex-1">
                  {tier.focus.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span
                        className={`mt-1 inline-flex size-4 shrink-0 items-center justify-center rounded-full ${
                          featured ? "bg-primary/20" : "bg-primary/12"
                        }`}
                      >
                        <Check className="size-2.5 text-primary" strokeWidth={2.5} />
                      </span>
                      <span className="text-[13.5px] text-foreground/85 leading-snug">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  asChild
                  variant={featured ? "default" : "outline"}
                  className={`mt-8 w-full rounded-xl font-semibold group ${
                    featured
                      ? ""
                      : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-primary/30"
                  }`}
                >
                  <a href="#contact" className="inline-flex items-center justify-center gap-2">
                    {tier.cta}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </Button>
              </article>
            );
          })}
        </div>

        {/* Operational outcomes strip */}
        <div className="mt-12 md:mt-14 glass-card rounded-2xl p-5 md:p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="size-1.5 rounded-full bg-primary" />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {comparison.label}
            </span>
            <div className="ml-3 flex-1 h-px bg-gradient-to-r from-white/8 to-transparent" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {comparison.items.map((item, i) => {
              const Icon = comparisonIcons[i];
              return (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.015] px-3.5 py-3 hover:border-primary/25 transition"
                >
                  <span className="inline-flex size-7 items-center justify-center rounded-lg bg-primary/12 border border-primary/20 text-primary shrink-0">
                    <Icon className="size-3.5" />
                  </span>
                  <span className="text-[12px] font-medium text-foreground/85 leading-snug">
                    {item}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Consultative CTA */}
        <div className="mt-12 md:mt-14 relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/[0.08] via-primary/[0.03] to-transparent backdrop-blur-xl p-8 md:p-12">
          <div
            className="pointer-events-none absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-primary/15 blur-3xl"
            aria-hidden
          />

          <div className="relative grid md:grid-cols-[1fr_auto] gap-8 md:gap-10 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.08] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                {cta.eyebrow}
              </div>
              <h3 className="mt-5 text-2xl md:text-[2rem] font-semibold tracking-[-0.02em] leading-[1.15]">
                {cta.title}
              </h3>
              <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
                {cta.subtitle}
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-[11.5px] text-muted-foreground/80">
                <Check className="size-3 text-primary" />
                {cta.note}
              </p>
            </div>

            <div className="flex md:justify-end">
              <Button
                asChild
                size="lg"
                className="rounded-xl font-semibold group px-6 h-12"
              >
                <a href="#contact" className="inline-flex items-center gap-2">
                  <Calendar className="size-4" />
                  {cta.button}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
