import { useTranslation } from "react-i18next";
import {
  Stethoscope,
  Home,
  Hotel,
  CheckCircle2,
  Bell,
  CalendarClock,
  Users,
  MessageCircle,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const CLINIC_IMPROVEMENT_ICONS = [CheckCircle2, Users, Bell, CalendarClock];
const RESTAURANT_IMPROVEMENT_ICONS = [CalendarClock, Users, MessageCircle, Bell];
const REAL_ESTATE_IMPROVEMENT_ICONS = [MessageCircle, CheckCircle2, Workflow, CalendarClock];

function ClinicVisual({ t }: { t: (k: string) => string }) {
  const rows = [
    { t: "09:00", who: "M. Vidal", state: t("caseStudiesV2.clinic.improvements.0") },
  ];
  void rows;
  const items = [
    { time: "09:00", who: "M. Vidal" },
    { time: "09:30", who: "A. Roca" },
    { time: "10:00", who: "L. Serra" },
    { time: "10:30", who: "J. Puig" },
    { time: "11:00", who: "E. Tort" },
  ];
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-3">
      <div className="mt-3 space-y-1.5">
        {items.map((r) => (
          <div
            key={r.time}
            className="flex items-center justify-between rounded-md border border-white/[0.05] bg-white/[0.02] px-2.5 py-1.5"
          >
            <div className="flex items-center gap-3">
              <span className="text-[10.5px] tabular-nums text-muted-foreground/70">{r.time}</span>
              <span className="text-[11px] text-foreground/85">{r.who}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type CaseConfig = {
  key: "clinic" | "restaurant" | "realEstate";
  Icon: LucideIcon;
  improvementIcons: LucideIcon[];
};

const CASE_CONFIG: CaseConfig[] = [
  { key: "clinic", Icon: Stethoscope, improvementIcons: CLINIC_IMPROVEMENT_ICONS },
  { key: "restaurant", Icon: Hotel, improvementIcons: RESTAURANT_IMPROVEMENT_ICONS },
  { key: "realEstate", Icon: Home, improvementIcons: REAL_ESTATE_IMPROVEMENT_ICONS },
];

export function CaseStudies() {
  const { t } = useTranslation();
  return (
    <section
      id="case-studies"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[55%] h-[50%] bg-primary/[0.03] blur-[220px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("caseStudiesV2.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("caseStudiesV2.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("caseStudiesV2.subtitle")}
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-3 gap-4 md:gap-5">
          {CASE_CONFIG.map(({ key, Icon, improvementIcons }) => {
            const industry = t(`caseStudiesV2.${key}.industry`);
            const title = t(`caseStudiesV2.${key}.title`);
            const improvements = t(`caseStudiesV2.${key}.improvements`, {
              returnObjects: true,
            }) as string[];
            return (
              <article
                key={key}
                className="group relative glass-card rounded-2xl p-6 md:p-7 border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent transition-colors duration-500 hover:border-white/[0.1] flex flex-col"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary">
                    <Icon className="size-4" />
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground/60">
                    {industry}
                  </span>
                </div>
                <h3 className="mt-4 text-[1.1rem] font-semibold tracking-[-0.01em] leading-snug">
                  {title}
                </h3>

                <ul className="mt-4 space-y-1.5">
                  {improvements.map((label, i) => {
                    const ImpIcon = improvementIcons[i] ?? CheckCircle2;
                    return (
                      <li
                        key={label}
                        className="flex items-center gap-2.5 text-[12.5px] text-muted-foreground/85"
                      >
                        <ImpIcon className="size-3.5 text-primary/80" />
                        {label}
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Keep ClinicVisual import-only export-free helper to avoid lint
void ClinicVisual;
