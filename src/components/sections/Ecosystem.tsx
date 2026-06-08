import { useTranslation } from "react-i18next";

export function Ecosystem() {
  const { t } = useTranslation();

  return (
    <section id="ecosystem" className="py-10 md:py-14 relative">
      <div className="mx-auto max-w-4xl px-4 md:px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          {t("ecosystemTransition.title")}
        </h2>
        <p className="mt-3 text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {t("ecosystemTransition.subtitle")}
        </p>
      </div>
    </section>
  );
}
