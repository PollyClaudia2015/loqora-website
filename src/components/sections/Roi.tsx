import { useTranslation } from "react-i18next";
import { ArrowRight, Check } from "lucide-react";

export function Roi() {
  const { t } = useTranslation();
  const beforeItems = t("roiV2.before", { returnObjects: true }) as string[];
  const afterItems = t("roiV2.after", { returnObjects: true }) as string[];

  return (
    <section className="py-16 md:py-24 relative">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("roiV2.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("roiV2.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65]">
            {t("roiV2.subtitle")}
          </p>
        </div>

        <div className="mt-16 md:mt-20 grid md:grid-cols-2 gap-6 md:gap-10 relative">
          <div className="rounded-3xl p-8 md:p-10 bg-white/[0.015] border border-white/[0.05]">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-muted-foreground/70">
              <span className="size-1.5 rounded-full bg-muted-foreground/40" />
              {t("roiV2.beforeLabel")}
            </div>
            <ul className="mt-8 space-y-5">
              {beforeItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 text-[17px] md:text-[18px] text-muted-foreground/70 leading-snug"
                >
                  <span className="size-1.5 rounded-full bg-muted-foreground/30 shrink-0" />
                  <span className="line-through decoration-muted-foreground/20 decoration-[1px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 size-14 rounded-full bg-primary/15 border border-primary/30 items-center justify-center backdrop-blur-md shadow-[0_0_40px_-8px_hsl(var(--primary)/0.4)]">
            <ArrowRight className="size-6 text-primary" />
          </div>

          <div className="rounded-3xl p-8 md:p-10 bg-gradient-to-b from-primary/[0.06] to-transparent border border-primary/20">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-primary">
              <span className="size-1.5 rounded-full bg-primary" />
              {t("roiV2.afterLabel")}
            </div>
            <ul className="mt-8 space-y-5">
              {afterItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 text-[18px] md:text-[19px] font-medium text-foreground leading-snug tracking-[-0.01em]"
                >
                  <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary/15 text-primary shrink-0">
                    <Check className="size-3" strokeWidth={2.5} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
