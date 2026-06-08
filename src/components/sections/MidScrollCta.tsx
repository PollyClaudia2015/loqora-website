import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

const scrollToContact = () => {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export function MidScrollCta() {
  const { t } = useTranslation();

  return (
    <section
      id="mid-scroll-cta"
      className="relative py-16 md:py-20 section-divider"
      aria-label={t("midCta.eyebrow")}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-primary/[0.04] blur-[200px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 md:px-6">
        <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.03] via-white/[0.015] to-transparent px-6 md:px-12 py-10 md:py-12 overflow-hidden">
          <div
            className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="grid md:grid-cols-[1.4fr_auto] items-center gap-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-primary" />
                {t("midCta.eyebrow")}
              </div>
              <h2 className="mt-4 text-2xl md:text-[1.85rem] font-semibold tracking-[-0.015em] leading-[1.2] text-foreground/95">
                {t("midCta.title")}
              </h2>
              <p className="mt-3 text-[14.5px] md:text-[15px] text-muted-foreground leading-[1.65] max-w-xl">
                {t("midCta.description")}
              </p>
            </div>
            <div className="flex md:justify-end">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="group h-auto min-h-12 w-full md:w-auto px-6 py-3 rounded-xl bg-foreground text-background hover:bg-foreground/90 font-medium tracking-[-0.005em] whitespace-normal text-center leading-snug"
              >
                {t("midCta.button")}
                <ArrowRight className="ml-2 size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

