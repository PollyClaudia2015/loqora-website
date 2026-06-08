import { useTranslation } from "react-i18next";
import { ArrowRight, Stethoscope, UtensilsCrossed, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Pillar = {
  key: "clinics" | "restaurants" | "realEstate";
  icon: typeof Stethoscope;
  href: string;
};

const PILLARS: Pillar[] = [
  { key: "clinics", icon: Stethoscope, href: "#clinicas" },
  { key: "restaurants", icon: UtensilsCrossed, href: "#restaurantes" },
  { key: "realEstate", icon: Building2, href: "#inmobiliarias" },
];

export function Hero() {
  const { t } = useTranslation();

  return (
    <section
      id="top"
      className="relative pt-20 md:pt-28 pb-10 md:pb-12 overflow-hidden"
      data-hero-section
    >
      <div className="relative mx-auto max-w-5xl px-4 md:px-6 text-center animate-[fade-up_0.7s_ease-out_both]" data-hero-content>
        <h1 className="mt-2 text-[2rem] sm:text-[2.4rem] md:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] sm:leading-[1.06] tracking-[-0.022em] text-foreground max-w-4xl mx-auto">
          {t("hero.headline")}
        </h1>

        <p className="mt-7 md:mt-8 text-[16.5px] md:text-[17px] text-muted-foreground max-w-2xl mx-auto leading-[1.6]">
          {(t("hero.subtitle") as string).split(/(LOQORA®?)/g).map((part, i) =>
            part === "LOQORA®" || part === "LOQORA" ? (
              <span key={i} className="whitespace-nowrap text-foreground/90 font-medium">
                LOQORA
                <sup className="ml-[0.08em] text-[0.55em] font-medium align-super tracking-normal text-foreground/55 relative -top-[0.15em]">
                  ®
                </sup>
              </span>
            ) : (
              <span key={i}>{part}</span>
            )
          )}
        </p>

        <p className="mt-5 md:mt-6 text-[15px] md:text-[16px] font-medium text-foreground/85 max-w-2xl mx-auto leading-[1.55]">
          {t("hero.impact")}
        </p>

        <div className="mt-7 md:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Button
            asChild
            className="h-11 rounded-xl px-6 text-[14px] font-medium tracking-tight w-full sm:w-auto sm:min-w-[205px] shadow-[0_6px_18px_-10px_oklch(0.86_0.19_128/0.35)] hover:shadow-[0_8px_22px_-12px_oklch(0.86_0.19_128/0.45)]"
          >
            <a href="#contact">{t("hero.ctaPrimary")}</a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-xl px-6 text-[14px] font-medium tracking-tight w-full sm:w-auto sm:min-w-[220px]"
          >
            <a href="#how">{t("hero.ctaSecondary")}</a>
          </Button>
        </div>
      </div>

      {/* Three industry pillars */}
      <div className="relative mx-auto max-w-6xl px-4 md:px-6 mt-12 md:mt-14 animate-[fade-up_0.9s_ease-out_both]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {PILLARS.map(({ key, icon: Icon, href }) => (
            <a
              key={key}
              href={href}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.035] hover:border-primary/25 transition-all p-6 md:p-7 text-left overflow-hidden"
            >
              <div
                className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                aria-hidden
              />
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary/90">
                  <Icon className="size-[18px]" />
                </span>
                <h3 className="text-[15.5px] font-semibold tracking-tight text-foreground">
                  {t(`hero.pillars.${key}.title`)}
                </h3>
              </div>
              <p className="mt-4 text-[13.5px] leading-[1.55] text-muted-foreground">
                {t(`hero.pillars.${key}.desc`)}
              </p>
              <div className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-medium text-primary/85 group-hover:text-primary transition-colors">
                <span>{t("hero.exploreCta")}</span>
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 md:mt-14 flex items-center justify-center">
          <p className="text-[15px] md:text-[17px] text-white font-semibold tracking-[-0.01em] text-center max-w-md">
            {t("hero.trusted")}
          </p>
        </div>
      </div>
    </section>
  );
}
