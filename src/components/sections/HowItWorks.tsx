import { useTranslation } from "react-i18next";
import {
  UserPlus,
  MessageCircle,
  CalendarCheck,
  Sparkles,
  Star,
  TrendingUp,
  Repeat,
  ChevronRight,
  CheckCircle2,
  Inbox,
  BarChart3,
  Building2,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";

const JOURNEY_ICONS = [UserPlus, MessageCircle, CalendarCheck, Sparkles, Star, TrendingUp, Repeat];
const CARD_ICONS = [CheckCircle2, Inbox, BarChart3, TrendingUp];
const SECTOR_ICONS = [Stethoscope, UtensilsCrossed, Building2];

export function HowItWorks() {
  const { t } = useTranslation();
  const journey = t("howItWorksV2.journey", { returnObjects: true }) as string[];
  const cards = t("howItWorksV2.cards", { returnObjects: true }) as { title: string; desc: string }[];
  const sectors = t("howItWorksV2.sectors", { returnObjects: true }) as { name: string; desc: string }[];

  return (
    <section id="how" className="-mt-10 md:-mt-16 pt-0 pb-14 md:pb-16 relative scroll-mt-4">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <div
            className="inline-flex items-center glass rounded-full px-3 py-1 text-xs text-primary font-semibold uppercase tracking-wider"
            style={{ gap: "12px" }}
          >
            <span
              aria-hidden
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "9999px",
                backgroundColor: "#B8FF6A",
                boxShadow: "0 0 6px rgba(184,255,106,0.55)",
              }}
            />
            {t("howItWorksV2.eyebrow")}
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            {t("howItWorksV2.title")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            {t("howItWorksV2.subtitle")}
          </p>
        </div>

        <div className="mt-6 md:mt-8 glass-card rounded-2xl p-4 md:p-6 relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,oklch(0.72_0.18_250_/_0.08),transparent_70%)]" />

          <div className="timeline-line-wrapper hidden md:block absolute top-[46px] left-[46px] right-[46px] h-px pointer-events-none z-10">
            <div className="h-px w-full bg-gradient-to-r from-primary/40 via-primary/70 to-primary/40" />
            <div className="absolute inset-0 h-px w-full bg-primary/20 blur-[2px]" />
            <span aria-hidden className="timeline-line-flow" />
          </div>
          <style>{`
            .timeline-line-wrapper { overflow: hidden; }
            .timeline-line-flow {
              position: absolute;
              top: 50%;
              left: -15%;
              width: 15%;
              height: 2px;
              transform: translateY(-50%);
              background: linear-gradient(90deg, transparent 0%, rgba(184,255,106,0.15) 20%, rgba(184,255,106,1) 50%, rgba(184,255,106,0.15) 80%, transparent 100%);
              box-shadow: 0 0 14px rgba(184,255,106,0.75);
              animation: timelineFlow 6s linear infinite;
              pointer-events: none;
              z-index: 10;
            }
            @keyframes timelineFlow {
              0% { left: -15%; }
              100% { left: 100%; }
            }
          `}</style>

          <ol className="relative flex flex-wrap md:flex-nowrap items-center justify-between gap-x-1.5 gap-y-2 md:gap-1">
            {journey.map((label, i) => {
              const Icon = JOURNEY_ICONS[i] ?? UserPlus;
              return (
                <li key={label} className="flex items-center gap-1 md:gap-1">
                  <div className="flex flex-col items-center gap-1 md:gap-1.5 min-w-[60px] md:min-w-[88px]">
                    <div
                      className="size-9 md:size-11 rounded-xl bg-primary/14 border border-primary/35 flex items-center justify-center backdrop-blur-sm"
                      style={{
                        boxShadow:
                          "0 0 0 1px oklch(0.72 0.18 250 / 0.08), 0 0 10px oklch(0.72 0.18 250 / 0.12)",
                      }}
                    >
                      <Icon
                        className="size-[16px] md:size-[18px] text-primary"
                        strokeWidth={1.6}
                        style={{
                          filter: "drop-shadow(0 0 4px oklch(0.72 0.18 250 / 0.35))",
                        }}
                      />
                    </div>
                    <span className="text-[10.5px] md:text-[11px] font-medium tracking-tight text-foreground/90 text-center leading-tight">
                      {label}
                    </span>
                  </div>
                  {i < journey.length - 1 && (
                    <ChevronRight className="size-3 md:size-3.5 text-primary/60 shrink-0" strokeWidth={2.2} />
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 how-cards">
          {cards.map((card, i) => {
            const Icon = CARD_ICONS[i] ?? CheckCircle2;
            return (
              <div
                key={card.title}
                className="glass-card rounded-2xl p-5 hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="size-10 rounded-xl bg-primary/12 border border-primary/25 flex items-center justify-center">
                  <Icon className="size-[18px] text-primary" strokeWidth={1.6} />
                </div>
                <h3 className="mt-4 font-semibold text-[14.5px] leading-snug tracking-tight">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-[13px] text-muted-foreground leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          {sectors.map((sector, i) => {
            const Icon = SECTOR_ICONS[i] ?? Stethoscope;
            return (
              <div
                key={sector.name}
                className="glass-card rounded-xl p-4 flex gap-3 hover:border-primary/30 transition-all duration-300"
              >
                <div className="size-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <Icon className="size-[16px] text-primary" strokeWidth={1.6} />
                </div>
                <div className="min-w-0">
                  <div className="text-[12.5px] font-semibold tracking-tight">{sector.name}</div>
                  <p className="text-[12.5px] text-muted-foreground leading-relaxed mt-0.5">
                    {sector.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
