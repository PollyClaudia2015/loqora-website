import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  PlayCircle,
  TrendingDown,
  Zap,
  Clock,
  Eye,
  Smile,
  Stethoscope,
  HeartPulse,
  KeyRound,
  UtensilsCrossed,
  Briefcase,
} from "lucide-react";

const benefitIcons = [TrendingDown, Zap, Clock, Eye, Smile];
const audienceIcons = [Stethoscope, HeartPulse, KeyRound, UtensilsCrossed, Briefcase];

export function FinalCta() {
  const { t } = useTranslation();
  const benefits = t("finalCta.benefits", { returnObjects: true }) as string[];
  const audiences = t("finalCta.audiences", { returnObjects: true }) as string[];

  return (
    <section className="py-16 md:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-3xl glass-card p-8 md:p-14">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,oklch(0.86_0.19_128_/_0.12),transparent_65%)]" />

          {/* Eyebrow */}
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-xs text-primary font-semibold uppercase tracking-wider">
              <span className="size-1.5 rounded-full bg-primary" />
              {t("finalCta.eyebrow")}
            </span>
          </div>

          {/* Headline */}
          <h2 className="mt-5 text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] text-center max-w-3xl mx-auto">
            {t("finalCta.title")}
          </h2>
          <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed text-center max-w-2xl mx-auto">
            {t("finalCta.subtitle")}
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="rounded-xl font-semibold h-12 px-6 text-sm"
            >
              <a href="#contact">
                {t("finalCta.ctaPrimary")} <ArrowRight className="ml-1.5 size-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-xl font-semibold h-12 px-6 text-sm border-white/15 bg-white/[0.02] hover:bg-white/[0.05]"
            >
              <a href="#demo">
                <PlayCircle className="mr-1.5 size-4" />
                {t("finalCta.ctaSecondary")}
              </a>
            </Button>
          </div>

          {/* Benefits row */}
          <div className="mt-10 pt-8 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              {benefits.map((label, i) => {
                const Icon = benefitIcons[i] ?? Zap;
                return (
                  <div
                    key={label}
                    className="flex items-center gap-2 text-[12.5px] font-medium text-foreground/75"
                  >
                    <Icon className="size-3.5 text-primary/80" />
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Who it's for */}
          <div className="mt-8 pt-6 border-t border-white/5">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-4">
              {t("finalCta.audienceTitle")}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {audiences.map((label, i) => {
                const Icon = audienceIcons[i] ?? Briefcase;
                return (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11.5px] font-medium text-foreground/80"
                  >
                    <Icon className="size-3 text-primary/70" />
                    {label}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
