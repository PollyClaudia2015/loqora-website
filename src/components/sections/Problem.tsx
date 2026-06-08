import { useTranslation } from "react-i18next";
import { UserX, MessageSquareWarning, BellOff, CalendarX, TrendingDown, FolderX } from "lucide-react";

const icons = [UserX, MessageSquareWarning, BellOff, CalendarX, TrendingDown, FolderX];

export function Problem() {
  const { t } = useTranslation();
  const items = t("problem.items", { returnObjects: true }) as { title: string; desc: string }[];
  return (
    <section id="problem" className="py-20 md:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/90">
            <span className="size-1.5 rounded-full bg-primary/80" />
            {t("problem.eyebrow")}
          </div>

          <h2 className="mt-7 text-[34px] md:text-[46px] font-semibold tracking-tight leading-[1.08] text-foreground/95 max-w-2xl">
            {t("problem.title")}
          </h2>

          <p className="mt-7 text-[17px] md:text-[18px] text-muted-foreground/85 leading-[1.7] max-w-xl">
            {t("problem.p1")}
          </p>

          <p className="mt-5 text-[14px] text-muted-foreground/60 leading-[1.75] max-w-lg">
            {t("problem.p2")}
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-fr">
          {items.map((it, i) => {
            const Icon = icons[i];
            return (
              <div
                key={it.title}
                className="glass-card rounded-2xl p-6 h-full flex flex-col group hover:-translate-y-0.5 hover:border-primary/25 transition-all duration-300"
                style={{
                  animationDelay: `${i * 60}ms`,
                  background: "linear-gradient(180deg, oklch(1 0 0 / 0.04), oklch(1 0 0 / 0.015))",
                  borderColor: "oklch(1 0 0 / 0.08)",
                }}
              >
                <div className="size-10 rounded-xl glass flex items-center justify-center mb-5 group-hover:bg-primary/15 transition shrink-0">
                  <Icon className="size-[18px] text-primary" strokeWidth={1.6} />
                </div>
                <h3 className="font-semibold text-[15px] leading-snug tracking-tight text-foreground/95 mb-2 min-h-[2.5em]">
                  {it.title}
                </h3>
                <p className="text-[13px] text-muted-foreground/75 leading-[1.65]">
                  {it.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
      {eyebrow && (
        <div className={`inline-flex items-center gap-[12px] glass rounded-full px-3 py-1 text-xs text-primary font-semibold uppercase tracking-wider`}>
          <span
            aria-hidden
            style={{ width: "7px", height: "7px", borderRadius: "9999px", backgroundColor: "#B8FF6A", boxShadow: "0 0 6px rgba(184,255,106,0.55)" }}
          />
          {eyebrow}
        </div>
      )}
      <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight leading-tight">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{subtitle}</p>}
    </div>
  );
}
