import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import {
  Stethoscope,
  Hotel,
  Building2,
  Check,
  Clock,
  RefreshCw,
  MessageCircle,
  Calendar,
  Users,
  ArrowRight,
} from "lucide-react";

type IndustryKey = "clinics" | "hospitality" | "realEstate";

type Row = {
  time: string;
  name: string;
  detail: string;
  status: "confirmed" | "pending" | "reschedule";
};

type Bubble = { from: "system" | "client"; text: string };

type Metric = { label: string; value: string; sub: string };

type Industry = {
  key: IndustryKey;
  Icon: typeof Stethoscope;
  rows: Row[];
  bubbles: Bubble[];
  metrics: Metric[];
};

export function IndustrySwitcher() {
  const { t } = useTranslation();
  const [active, setActive] = useState<IndustryKey>("clinics");

  const industries: Industry[] = [
    {
      key: "clinics",
      Icon: Stethoscope,
      rows: t("industrySwitch.clinics.rows", { returnObjects: true }) as Row[],
      bubbles: t("industrySwitch.clinics.bubbles", { returnObjects: true }) as Bubble[],
      metrics: t("industrySwitch.clinics.metrics", { returnObjects: true }) as Metric[],
    },
    {
      key: "hospitality",
      Icon: Hotel,
      rows: t("industrySwitch.hospitality.rows", { returnObjects: true }) as Row[],
      bubbles: t("industrySwitch.hospitality.bubbles", { returnObjects: true }) as Bubble[],
      metrics: t("industrySwitch.hospitality.metrics", { returnObjects: true }) as Metric[],
    },
    {
      key: "realEstate",
      Icon: Building2,
      rows: t("industrySwitch.realEstate.rows", { returnObjects: true }) as Row[],
      bubbles: t("industrySwitch.realEstate.bubbles", { returnObjects: true }) as Bubble[],
      metrics: t("industrySwitch.realEstate.metrics", { returnObjects: true }) as Metric[],
    },
  ];

  const current = industries.find((i) => i.key === active)!;

  const statusStyle: Record<Row["status"], string> = {
    confirmed: "bg-primary/12 text-primary border-primary/25",
    pending: "bg-white/[0.04] text-foreground/75 border-white/10",
    reschedule: "bg-warning/12 text-warning border-warning/25",
  };
  const statusIcon: Record<Row["status"], ReactNode> = {
    confirmed: <Check className="size-3" />,
    pending: <Clock className="size-3" />,
    reschedule: <RefreshCw className="size-3" />,
  };

  return (
    <section
      id="industry-switch"
      className="relative py-16 md:py-24 section-divider"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("industrySwitch.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("industrySwitch.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("industrySwitch.subtitle")}
          </p>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label={t("industrySwitch.eyebrow") as string}
          className="mt-10 inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-white/[0.02] p-1.5 backdrop-blur"
        >
          {industries.map((ind) => {
            const isActive = ind.key === active;
            return (
              <button
                key={ind.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(ind.key)}
                className={[
                  "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13.5px] font-medium tracking-tight transition-all duration-300 ease-out",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-[0_10px_28px_-12px_oklch(0.86_0.19_128/0.5)]"
                    : "text-foreground/70 hover:text-foreground hover:bg-white/[0.04]",
                ].join(" ")}
              >
                <ind.Icon className="size-4" />
                {t(`industrySwitch.tabs.${ind.key}`)}
              </button>
            );
          })}
        </div>

        {/* Stage */}
        <div
          key={active}
          className="mt-10 grid lg:grid-cols-12 gap-6 animate-[fade-up_0.55s_ease-out_both]"
        >
          {/* Operational dashboard */}
          <div className="lg:col-span-7 glass-card rounded-2xl overflow-hidden">
            {/* Chrome */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.015]">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-white/12" />
                <span className="size-2.5 rounded-full bg-white/12" />
                <span className="size-2.5 rounded-full bg-white/12" />
                <span className="ml-3 text-[11px] font-mono text-muted-foreground">
                  loqora.app / {active === "realEstate" ? "Real Estate" : active === "clinics" ? "Clinics" : "Hospitality"}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                <span className="size-1.5 rounded-full bg-primary animate-pulse" />
                {t("industrySwitch.live")}
              </span>
            </div>

            {/* Header */}
            <div className="px-5 py-4 flex items-center justify-between border-b border-white/5">
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  {t(`industrySwitch.${active}.dashboardEyebrow`)}
                </div>
                <div className="text-[15px] font-semibold mt-0.5 tracking-tight">
                  {t(`industrySwitch.${active}.dashboardTitle`)}
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-[11px]">
                {current.metrics.slice(0, 2).map((m) => (
                  <span
                    key={m.label}
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-foreground/80"
                  >
                    <span className="font-semibold text-foreground">{m.value}</span>
                    <span className="text-muted-foreground">{m.label}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Rows */}
            <ul className="divide-y divide-white/5">
              {current.rows.map((r) => (
                <li
                  key={r.time + r.name}
                  className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.015]"
                >
                  <div className="font-mono text-[13px] text-foreground/85 w-14 shrink-0">
                    {r.time}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[13.5px] font-semibold truncate tracking-tight">
                      {r.name}
                    </div>
                    <div className="text-[12px] text-muted-foreground truncate">
                      {r.detail}
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] px-2 py-1 rounded-md border ${statusStyle[r.status]}`}
                  >
                    {statusIcon[r.status]}
                    {t(`industrySwitch.status.${r.status}`)}
                  </span>
                </li>
              ))}
            </ul>

            {/* Footer bar */}
            <div className="px-5 py-3 border-t border-white/10 bg-white/[0.015] flex items-center justify-between text-[11.5px]">
              <div className="flex items-center gap-3 text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MessageCircle className="size-3.5 text-primary/90" /> WhatsApp
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-3.5 text-primary/90" /> Calendar
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="size-3.5 text-primary/90" /> CRM
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-primary font-semibold">
                <Check className="size-3.5" /> {t("industrySwitch.synced")}
              </span>
            </div>
          </div>

          {/* WhatsApp preview + metrics */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="size-8 rounded-lg bg-primary/12 border border-primary/25 flex items-center justify-center">
                    <MessageCircle className="size-4 text-primary" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[13px] font-semibold tracking-tight">
                      {t(`industrySwitch.${active}.phoneLabel`)}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {t("industrySwitch.viaWhatsapp")}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                  {t("industrySwitch.live")}
                </span>
              </div>

              <div className="mt-5 space-y-2.5">
                {current.bubbles.map((b, i) => (
                  <div
                    key={i}
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-snug ${
                      b.from === "system"
                        ? "bg-white/[0.04] border border-white/10 text-foreground/90"
                        : "ml-auto bg-primary/12 border border-primary/25 text-foreground"
                    }`}
                  >
                    {b.text}
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between text-[11px] text-muted-foreground border-t border-white/5 pt-3">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-primary" />
                  {t("industrySwitch.delivered")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ArrowRight className="size-3.5 text-primary/80" />
                  {t("industrySwitch.routed")}
                </span>
              </div>
            </div>

            {/* Metrics strip */}
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.015] p-2.5">
              <div className="grid grid-cols-3 gap-2">
                {current.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl bg-white/[0.02] p-3 flex flex-col"
                  >
                    <div className="text-[16px] font-semibold tracking-tight tabular-nums">
                      {m.value}
                    </div>
                    <div className="text-[10.5px] uppercase tracking-[0.12em] text-foreground/80 mt-1.5">
                      {m.label}
                    </div>
                    <div className="text-[10px] text-muted-foreground/60 mt-0.5">
                      {m.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
