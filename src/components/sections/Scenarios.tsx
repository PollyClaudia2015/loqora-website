import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { SectionHeader } from "./Problem";
import {
  Stethoscope,
  Home,
  UtensilsCrossed,
  Check,
  Calendar,
  MessageCircle,
  Bell,
  Users,
  ArrowRight,
  CircleDot,
  Activity,
} from "lucide-react";

type Slot = { time: string; name: string; tag: string; channel: string };
type ScenarioUI = {
  title: string;
  doctorLabel: string;
  slots: Slot[];
  event: string;
};
type Scenario = {
  key: string;
  label: string;
  subtitle: string;
  description: string;
  pains: string[];
  outcome: string;
  ui: ScenarioUI;
};

const ICONS: Record<string, any> = {
  clinic: Stethoscope,
  realestate: Home,
  hospitality: UtensilsCrossed,
};

const CHANNEL_ICONS: Record<string, any> = {
  WhatsApp: MessageCircle,
  Auto: Bell,
  Email: MessageCircle,
  Team: Users,
  Equip: Users,
  Equipo: Users,
  CRM: Activity,
};

export function Scenarios() {
  const { t } = useTranslation();
  const scenarios = t("scenarios.scenarios", { returnObjects: true }) as Scenario[];
  const events = t("scenarios.events", { returnObjects: true }) as string[];
  const liveLabel = t("scenarios.liveLabel");

  return (
    <section id="scenarios" className="py-16 md:py-24 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute top-1/3 right-0 w-[50%] h-[60%] bg-primary/[0.04] blur-[180px] rounded-full" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow={t("scenarios.eyebrow")}
          title={t("scenarios.title")}
          subtitle={t("scenarios.subtitle")}
        />

        <div className="mt-16 space-y-8 md:space-y-10">
          {scenarios.map((s, i) => (
            <ScenarioBlock key={s.key} scenario={s} index={i} />
          ))}
        </div>

        {/* Live events strip */}
        <div className="mt-14 glass-card rounded-2xl p-5 md:p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="relative flex size-2">
              <span className="absolute inset-0 rounded-full bg-primary/60 animate-ping" />
              <span className="relative size-2 rounded-full bg-primary" />
            </span>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {liveLabel}
            </span>
            <div className="ml-3 flex-1 h-px bg-gradient-to-r from-white/8 to-transparent" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {events.map((ev) => (
              <div
                key={ev}
                className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.015] px-3.5 py-2.5"
              >
                <span className="size-2 rounded-full bg-primary/70 shrink-0" />
                <span className="text-[12px] font-medium text-foreground/85 leading-snug">
                  {ev}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ScenarioBlock({ scenario, index }: { scenario: Scenario; index: number }) {
  const Icon = ICONS[scenario.key] ?? CircleDot;
  const reverse = index % 2 === 1;

  // rotating active slot to give calm live feel
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setActive((a) => (a + 1) % scenario.ui.slots.length),
      2400
    );
    return () => clearInterval(id);
  }, [scenario.ui.slots.length]);

  return (
    <article
      className={`grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch glass-card rounded-3xl p-5 md:p-7 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Left: operational dashboard mock */}
      <div className="relative rounded-2xl border border-white/[0.06] bg-[oklch(0.18_0.04_265/0.5)] backdrop-blur-md p-4 md:p-5 overflow-hidden">
        {/* Subtle inner glow */}
        <div
          className="pointer-events-none absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
          aria-hidden
        />

        {/* Dashboard header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-lg bg-primary/12 border border-primary/20 flex items-center justify-center">
              <Icon className="size-4 text-primary" strokeWidth={1.6} />
            </div>
            <div>
              <div className="text-[11.5px] font-semibold tracking-tight">
                {scenario.ui.title}
              </div>
              <div className="text-[10px] text-muted-foreground/75">
                {scenario.ui.doctorLabel}
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] text-primary px-2 py-0.5 rounded-full border border-primary/25 bg-primary/[0.08]">
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 rounded-full bg-primary/60 animate-ping" />
              <span className="relative size-1.5 rounded-full bg-primary" />
            </span>
            Live
          </span>
        </div>

        {/* Slot rows */}
        <ul className="space-y-1.5">
          {scenario.ui.slots.map((slot, i) => {
            const ChannelIcon = CHANNEL_ICONS[slot.channel] ?? MessageCircle;
            const isActive = i === active;
            return (
              <li
                key={i}
                className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-all duration-500 ${
                  isActive
                    ? "border-primary/30 bg-primary/[0.06] translate-x-0.5"
                    : "border-white/[0.05] bg-white/[0.015]"
                }`}
              >
                <Calendar
                  className={`size-3.5 shrink-0 ${
                    isActive ? "text-primary" : "text-muted-foreground/60"
                  }`}
                />
                <span className="text-[11.5px] font-medium tabular-nums text-foreground/85 w-14 shrink-0">
                  {slot.time}
                </span>
                <span className="text-[11.5px] text-foreground/90 flex-1 truncate">
                  {slot.name}
                </span>
                <span
                  className={`text-[9.5px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded border shrink-0 ${
                    isActive
                      ? "bg-primary/15 text-primary border-primary/25"
                      : "bg-white/[0.04] text-foreground/70 border-white/10"
                  }`}
                >
                  {slot.tag}
                </span>
                <span className="hidden md:inline-flex items-center gap-1 text-[10px] text-muted-foreground/70 shrink-0">
                  <ChannelIcon className="size-3" />
                  {slot.channel}
                </span>
              </li>
            );
          })}
        </ul>

        {/* Floating live event toast */}
        <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/[0.06] px-3 py-2">
          <Check className="size-3.5 text-primary" />
          <span className="text-[11.5px] text-foreground/85">{scenario.ui.event}</span>
        </div>
      </div>

      {/* Right: explanation */}
      <div className="flex flex-col p-1 md:p-3">
        <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.025] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/85">
          <span className="size-1.5 rounded-full bg-primary" />
          Scenario {String(index + 1).padStart(2, "0")}
        </div>

        <h3 className="mt-4 text-[1.5rem] md:text-[1.75rem] font-semibold tracking-[-0.02em] leading-tight">
          {scenario.label}
        </h3>
        <p className="mt-1 text-[12.5px] uppercase tracking-[0.14em] text-primary/85 font-medium">
          {scenario.subtitle}
        </p>

        <p className="mt-4 text-[14.5px] text-muted-foreground leading-relaxed">
          {scenario.description}
        </p>

        {/* Pains solved */}
        <div className="mt-5">
          <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/70 mb-2.5">
            Operational pain solved
          </div>
          <div className="flex flex-wrap gap-1.5">
            {scenario.pains.map((p) => (
              <span
                key={p}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 text-[11.5px] text-foreground/80"
              >
                <span className="size-1.5 rounded-full bg-[oklch(0.65_0.16_25)]/70" />
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Outcome */}
        <div className="mt-6 rounded-xl border border-primary/20 bg-gradient-to-r from-primary/[0.08] via-primary/[0.04] to-transparent px-4 py-3.5 flex items-start gap-3">
          <ArrowRight className="size-4 text-primary mt-0.5 shrink-0" />
          <p className="text-[14px] font-medium text-foreground/90 leading-snug">
            {scenario.outcome}
          </p>
        </div>
      </div>
    </article>
  );
}
