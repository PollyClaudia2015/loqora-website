import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  ArrowDown,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const scrollToScenarios = () => {
  const el =
    document.getElementById("case-studies") ||
    document.getElementById("scenarios") ||
    document.getElementById("flows");
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const scrollToContact = () => {
  const el = document.getElementById("contact");
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export function FinalCtaPremium() {
  const { t } = useTranslation();

  return (
    <section
      id="final-cta"
      className="relative pt-2 md:pt-3 pb-0 section-divider overflow-hidden"
    >
      {/* Cinematic ambient lighting */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[75%] h-[60%] bg-primary/[0.05] blur-[260px] rounded-full" />
        <div className="absolute bottom-0 left-1/3 w-[40%] h-[40%] bg-primary/[0.03] blur-[220px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* CTA block */}
        <div className="relative rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/[0.06] via-white/[0.02] to-transparent px-8 md:px-14 py-12 md:py-16 overflow-hidden">
          <div
            className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            aria-hidden
          />
          <div className="grid md:grid-cols-[1.4fr_1fr] gap-10 items-start">
            <div>
              <div className="inline-flex items-center gap-2">
                <Sparkles className="size-3.5 text-primary/85" />
                <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/80">
                  {t("finalCta.ctaEyebrow")}
                </span>
              </div>
              <h3 className="mt-4 text-[1.6rem] md:text-[2rem] font-semibold tracking-[-0.015em] leading-[1.15] text-foreground/95">
                {t("finalCta.ctaTitle")}
              </h3>
              <p className="mt-4 text-[14.5px] text-muted-foreground leading-[1.65] max-w-xl">
                {t("finalCta.ctaBody")}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={scrollToContact}
                  size="lg"
                  className="group h-auto min-h-12 w-full sm:w-auto px-6 py-3 rounded-xl bg-foreground text-background hover:bg-foreground/90 font-medium tracking-[-0.005em] whitespace-normal text-center leading-snug"
                >
                  {t("finalCta.ctaPrimary")}
                  <ArrowRight className="ml-2 size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </Button>
                <Button
                  onClick={scrollToScenarios}
                  variant="ghost"
                  size="lg"
                  className="h-auto min-h-12 w-full sm:w-auto px-6 py-3 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] text-foreground/90 whitespace-normal text-center leading-snug"
                >
                  {t("finalCta.ctaSecondary")}
                  <ArrowDown className="ml-2 size-4 shrink-0" />
                </Button>
              </div>

              <p className="mt-5 text-[11.5px] uppercase tracking-[0.18em] text-muted-foreground/55">
                {t("finalCta.ctaSmallLine")}
              </p>
            </div>

            {/* Trust panel — what actually happens next */}
            <div className="relative rounded-2xl border border-white/[0.06] bg-white/[0.015] p-6 md:p-7">
              <div className="text-[10.5px] uppercase tracking-[0.22em] text-primary/80">
                {t("finalCta.trustTitle")}
              </div>
              <ol className="mt-4 space-y-3.5 text-[13px] text-foreground/85 leading-[1.55]">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 size-5 rounded-md border border-white/10 bg-white/[0.03] flex items-center justify-center text-[10.5px] font-semibold text-primary/90 shrink-0">1</span>
                  <span><span className="text-foreground/95 font-medium">{t("finalCta.trustSteps.0.title")}</span> {t("finalCta.trustSteps.0.desc")}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 size-5 rounded-md border border-white/10 bg-white/[0.03] flex items-center justify-center text-[10.5px] font-semibold text-primary/90 shrink-0">2</span>
                  <span><span className="text-foreground/95 font-medium">{t("finalCta.trustSteps.1.title")}</span> {t("finalCta.trustSteps.1.desc")}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 size-5 rounded-md border border-white/10 bg-white/[0.03] flex items-center justify-center text-[10.5px] font-semibold text-primary/90 shrink-0">3</span>
                  <span><span className="text-foreground/95 font-medium">{t("finalCta.trustSteps.2.title")}</span> {t("finalCta.trustSteps.2.desc")}</span>
                </li>
              </ol>
              <div className="mt-5 pt-4 border-t border-white/[0.05] text-[11px] uppercase tracking-[0.18em] text-muted-foreground/60">
                {t("finalCta.trustFooter")}
              </div>
            </div>
          </div>
        </div>

        {/* Closing line */}
        <div className="mt-14 text-center">
          <p className="text-[14.5px] text-muted-foreground/70 tracking-[0.005em] max-w-2xl mx-auto">
            {t("finalCta.closing")}
          </p>
        </div>
      </div>

      {/* Cinematic fade into footer */}
      <div
        className="pointer-events-none mt-16 h-32 bg-gradient-to-b from-transparent via-background/50 to-background"
        aria-hidden
      />
    </section>
  );
}
