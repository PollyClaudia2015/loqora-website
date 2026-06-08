import { useTranslation } from "react-i18next";
import { SectionHeader } from "./Problem";
import {
  AlertTriangle,
  MessageSquareWarning,
  CalendarX,
  StickyNote,
  Check,
  CalendarCheck,
  MessageCircle,
  Activity,
  ArrowRight,
  TrendingDown,
  Zap,
  Wind,
  CheckCircle2,
} from "lucide-react";

type Msg = { from: string; text: string; time: string };
type Slot = { time: string; name: string; status: string };

export function BeforeAfter() {
  const { t } = useTranslation();
  const before = {
    label: t("beforeAfter.before.label"),
    tag: t("beforeAfter.before.tag"),
    inboxTitle: t("beforeAfter.before.inboxTitle"),
    agendaTitle: t("beforeAfter.before.agendaTitle"),
    messages: t("beforeAfter.before.messages", { returnObjects: true }) as Msg[],
    slots: t("beforeAfter.before.slots", { returnObjects: true }) as Slot[],
    notes: t("beforeAfter.before.notes", { returnObjects: true }) as string[],
  };
  const after = {
    label: t("beforeAfter.after.label"),
    tag: t("beforeAfter.after.tag"),
    inboxTitle: t("beforeAfter.after.inboxTitle"),
    agendaTitle: t("beforeAfter.after.agendaTitle"),
    messages: t("beforeAfter.after.messages", { returnObjects: true }) as Msg[],
    slots: t("beforeAfter.after.slots", { returnObjects: true }) as Slot[],
    notes: t("beforeAfter.after.notes", { returnObjects: true }) as string[],
  };
  const metrics = t("beforeAfter.metrics", { returnObjects: true }) as string[];
  const metricIcons = [TrendingDown, Zap, Wind, CheckCircle2];

  return (
    <section id="before-after" className="py-16 md:py-24 relative overflow-hidden">
      {/* Ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[42%] h-[55%] bg-[oklch(0.55_0.16_25/0.05)] blur-[160px] rounded-full" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[42%] h-[55%] bg-primary/[0.06] blur-[160px] rounded-full" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow={t("beforeAfter.eyebrow")}
          title={t("beforeAfter.title")}
          subtitle={t("beforeAfter.subtitle")}
        />

        <div className="mt-16 grid lg:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-5 items-stretch">
          {/* BEFORE */}
          <div className="relative glass-card rounded-2xl p-6 md:p-7 border-white/[0.05] bg-white/[0.012] overflow-hidden">
            <PanelHeader
              label={before.label}
              tag={before.tag}
              tone="muted"
              icon={<AlertTriangle className="size-3.5" />}
            />

            {/* Inbox */}
            <DashboardCard title={before.inboxTitle} count={`${before.messages.length} pending`} tone="muted">
              <ul className="space-y-1.5">
                {before.messages.map((m, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 rounded-lg border border-white/[0.04] bg-white/[0.012] px-3 py-2 chaotic"
                    style={{ animationDelay: `${i * 0.18}s` }}
                  >
                    <MessageSquareWarning className="size-3.5 text-muted-foreground/70 mt-0.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-medium text-foreground/80 truncate">{m.from}</span>
                        <span className="text-[10px] text-muted-foreground/60 tabular-nums shrink-0">{m.time}</span>
                      </div>
                      <p className="text-[11.5px] text-muted-foreground/75 leading-snug truncate">{m.text}</p>
                    </div>
                    <span className="mt-1 size-1.5 rounded-full bg-[oklch(0.65_0.18_25)]/70 shrink-0" />
                  </li>
                ))}
              </ul>
            </DashboardCard>

            {/* Agenda */}
            <DashboardCard title={before.agendaTitle} count="conflicts" tone="muted" className="mt-3">
              <ul className="space-y-1.5">
                {before.slots.map((s, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2.5 rounded-lg border border-white/[0.04] bg-white/[0.012] px-3 py-2"
                  >
                    <CalendarX className="size-3.5 text-muted-foreground/60 shrink-0" />
                    <span className="text-[11.5px] font-medium tabular-nums text-foreground/75 w-12 shrink-0">{s.time}</span>
                    <span className="text-[11.5px] text-foreground/70 flex-1 truncate">{s.name}</span>
                    <span className="text-[9.5px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded border bg-[oklch(0.55_0.16_25/0.1)] text-[oklch(0.78_0.14_25)] border-[oklch(0.55_0.16_25/0.25)] shrink-0">
                      {s.status}
                    </span>
                  </li>
                ))}
              </ul>
            </DashboardCard>

            {/* Notes / chaos strip */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {before.notes.map((n, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.05] bg-white/[0.02] px-2 py-1 text-[10.5px] text-muted-foreground/70"
                >
                  <StickyNote className="size-3" />
                  {n}
                </span>
              ))}
            </div>
          </div>

          {/* DIVIDER */}
          <div className="hidden lg:flex flex-col items-center justify-center px-1">
            <div className="h-full w-px bg-gradient-to-b from-transparent via-white/8 to-transparent" />
            <div className="my-4 inline-flex items-center justify-center size-11 rounded-full border border-primary/25 bg-background/70 backdrop-blur shadow-[0_0_0_4px_oklch(var(--background)/0.6)]">
              <ArrowRight className="size-4 text-primary" />
            </div>
            <div className="h-full w-px bg-gradient-to-b from-transparent via-white/8 to-transparent" />
          </div>

          {/* AFTER */}
          <div className="relative glass-card rounded-2xl p-6 md:p-7 border-primary/15 bg-gradient-to-b from-primary/[0.03] to-transparent overflow-hidden">
            <div
              className="pointer-events-none absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
              aria-hidden
            />
            <PanelHeader
              label={after.label}
              tag={after.tag}
              tone="primary"
              icon={<Activity className="size-3.5" />}
            />

            {/* Communication timeline */}
            <DashboardCard title={after.inboxTitle} count="live" tone="primary">
              <ul className="relative space-y-1.5">
                <span className="absolute left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent" />
                {after.messages.map((m, i) => (
                  <li
                    key={i}
                    className="relative flex items-start gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.018] px-3 py-2 calm-in"
                    style={{ animationDelay: `${i * 0.12}s` }}
                  >
                    <span className="relative z-10 mt-0.5 inline-flex size-4 items-center justify-center rounded-full bg-primary/20 ring-2 ring-background shrink-0">
                      <MessageCircle className="size-2.5 text-primary" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-medium text-foreground truncate">{m.from}</span>
                        <span className="text-[10px] text-primary/80 tabular-nums shrink-0">{m.time}</span>
                      </div>
                      <p className="text-[11.5px] text-muted-foreground leading-snug truncate">{m.text}</p>
                    </div>
                    <Check className="size-3 text-primary shrink-0 mt-1" />
                  </li>
                ))}
              </ul>
            </DashboardCard>

            {/* Synchronized agenda */}
            <DashboardCard title={after.agendaTitle} count="synced" tone="primary" className="mt-3">
              <ul className="space-y-1.5">
                {after.slots.map((s, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.018] px-3 py-2"
                  >
                    <CalendarCheck className="size-3.5 text-primary shrink-0" />
                    <span className="text-[11.5px] font-medium tabular-nums text-foreground w-12 shrink-0">{s.time}</span>
                    <span className="text-[11.5px] text-foreground/90 flex-1 truncate">{s.name}</span>
                    <span className="text-[9.5px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded border bg-primary/15 text-primary border-primary/25 shrink-0">
                      {s.status}
                    </span>
                  </li>
                ))}
              </ul>
            </DashboardCard>

            {/* Status strip */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {after.notes.map((n, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-primary/[0.06] px-2 py-1 text-[10.5px] text-foreground/85"
                >
                  <span className="relative flex size-1.5">
                    <span className="absolute inset-0 rounded-full bg-primary/60 animate-ping" />
                    <span className="relative size-1.5 rounded-full bg-primary" />
                  </span>
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom metrics bar */}
        <div className="mt-10 md:mt-12 glass-card rounded-2xl p-4 md:p-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
            {metrics.map((label, i) => {
              const Icon = metricIcons[i];
              return (
                <div
                  key={label}
                  className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.015] px-3.5 py-2.5"
                >
                  <span className="inline-flex size-7 items-center justify-center rounded-lg bg-primary/12 border border-primary/20 text-primary shrink-0">
                    <Icon className="size-3.5" />
                  </span>
                  <span className="text-[12.5px] font-medium text-foreground/85 leading-snug">
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes chaoticShift {
          0%, 100% { transform: translateX(0); opacity: 0.92; }
          25% { transform: translateX(-1.5px); opacity: 0.85; }
          50% { transform: translateX(1.5px); opacity: 1; }
          75% { transform: translateX(-1px); opacity: 0.9; }
        }
        @keyframes calmIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .chaotic { animation: chaoticShift 4.5s ease-in-out infinite; }
        .calm-in { animation: calmIn 0.6s ease-out both; }
      `}</style>
    </section>
  );
}

function PanelHeader({
  label,
  tag,
  tone,
  icon,
}: {
  label: string;
  tag: string;
  tone: "primary" | "muted";
  icon: React.ReactNode;
}) {
  const isPrimary = tone === "primary";
  return (
    <div className="flex items-center justify-between mb-5">
      <div
        className={`inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] ${
          isPrimary ? "text-primary" : "text-muted-foreground/80"
        }`}
      >
        <span
          className={`size-1.5 rounded-full ${
            isPrimary ? "bg-primary" : "bg-muted-foreground/50"
          }`}
        />
        {label}
      </div>
      <span
        className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border ${
          isPrimary
            ? "border-primary/25 bg-primary/10 text-primary"
            : "border-white/[0.06] bg-white/[0.02] text-muted-foreground/70"
        }`}
      >
        {icon}
        {tag}
      </span>
    </div>
  );
}

function DashboardCard({
  title,
  count,
  tone,
  className = "",
  children,
}: {
  title: string;
  count: string;
  tone: "primary" | "muted";
  className?: string;
  children: React.ReactNode;
}) {
  const isPrimary = tone === "primary";
  return (
    <div className={`rounded-xl border border-white/[0.05] bg-white/[0.012] p-3 ${className}`}>
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/75">
          {title}
        </span>
        <span
          className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
            isPrimary
              ? "bg-primary/12 text-primary border border-primary/20"
              : "bg-white/[0.03] text-muted-foreground/70 border border-white/[0.06]"
          }`}
        >
          {count}
        </span>
      </div>
      {children}
    </div>
  );
}
