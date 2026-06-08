import { useTranslation } from "react-i18next";
import { Search, MessageCircle, CalendarCheck, MapPin, RefreshCw, Heart, ArrowRight } from "lucide-react";
import { SectionHeader } from "./Problem";

export function SystemLogic() {
  const { t } = useTranslation();
  const steps = [
    { name: t("system.steps.Discovery"), Icon: Search, color: "oklch(0.72 0.18 250)" },
    { name: t("system.steps.Contact"), Icon: MessageCircle, color: "oklch(0.55 0.15 155)" },
    { name: t("system.steps.Confirmation"), Icon: CalendarCheck, color: "oklch(0.80 0.13 195)" },
    { name: t("system.steps.Visit"), Icon: MapPin, color: "oklch(0.86 0.19 128)" },
    { name: t("system.steps.Followup"), Icon: RefreshCw, color: "oklch(0.78 0.16 300)" },
    { name: t("system.steps.Retention"), Icon: Heart, color: "oklch(0.88 0.17 95)" },
  ];

  return (
    <section id="system" className="py-16 md:py-24 relative">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          title={t("system.title")}
          subtitle={t("system.subtitle")}
        />

        <div className="mt-14 glass-card rounded-3xl p-6 md:p-10 relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,oklch(0.86_0.19_128_/_0.08),transparent_70%)]" />

          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-2">
            {steps.map(({ name, Icon, color }, i) => (
              <div key={name} className="flex items-center gap-3 md:gap-2">
                <div
                  className="flex flex-col items-center gap-2 px-4 py-3 rounded-2xl border min-w-[110px]"
                  style={{
                    background: `color-mix(in oklab, ${color} 10%, transparent)`,
                    borderColor: `color-mix(in oklab, ${color} 35%, transparent)`,
                  }}
                >
                  <div
                    className="size-10 rounded-xl flex items-center justify-center"
                    style={{ background: `color-mix(in oklab, ${color} 18%, transparent)` }}
                  >
                    <Icon className="size-5" style={{ color, transform: "scale(1.5)" }} />
                  </div>
                  <span className="text-xs font-semibold tracking-tight">{name}</span>
                </div>
                {i < steps.length - 1 && (
                  <ArrowRight className="size-4 text-muted-foreground shrink-0" />
                )}
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("system.footer")}
          </p>
        </div>
      </div>
    </section>
  );
}
