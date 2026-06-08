import { useTranslation } from "react-i18next";
import {
  Sunrise,
  Sun,
  CloudSun,
  Moon,
  Check,
  Clock,
  MessageCircle,
  Calendar,
  RefreshCw,
  ArrowRight,
  Activity,
} from "lucide-react";
import type { ReactNode } from "react";

type Moment = {
  key: "morning" | "midday" | "afternoon" | "evening";
  Icon: typeof Sunrise;
  time: string;
};

const moments: Moment[] = [
  { key: "morning", Icon: Sunrise, time: "08:30" },
  { key: "midday", Icon: Sun, time: "12:15" },
  { key: "afternoon", Icon: CloudSun, time: "16:00" },
  { key: "evening", Icon: Moon, time: "19:45" },
];

export function DailyWorkflow() {
  const { t } = useTranslation();

  return (
    <section id="daily-workflow" className="relative py-16 md:py-24 section-divider overflow-hidden">
      {/* Soft ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[60%] h-[40%] bg-primary/[0.025] blur-[120px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("daily.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("daily.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("daily.subtitle")}
          </p>
        </div>

        {/* Timeline */}
        <div className="mt-16 relative">
          {/* Vertical line — desktop only */}
          <div
            className="hidden lg:block absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent"
            aria-hidden
          />

          <div className="space-y-10 lg:space-y-14">
            {moments.map((m, i) => (
              <MomentRow key={m.key} moment={m} index={i} />
            ))}
          </div>
        </div>

        {/* Closing line */}
        <p className="mt-16 text-center text-[13.5px] text-muted-foreground tracking-tight max-w-2xl mx-auto leading-relaxed">
          {t("daily.footer")}
        </p>
      </div>
    </section>
  );
}

function MomentRow({ moment, index }: { moment: Moment; index: number }) {
  const { t } = useTranslation();
  const { key, Icon, time } = moment;

  return (
    <div
      className="relative grid lg:grid-cols-12 gap-6 lg:gap-8 items-start animate-[fade-up_0.7s_ease-out_both]"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      {/* Marker + copy */}
      <div className="lg:col-span-5 flex gap-4">
        <div className="shrink-0 relative">
          <div className="size-10 rounded-full bg-primary/12 border border-primary/25 flex items-center justify-center backdrop-blur">
            <Icon className="size-[18px] text-primary" />
          </div>
        </div>
        <div className="flex-1 pt-1">
          <div className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="font-mono text-foreground/70">{time}</span>
            <span className="size-1 rounded-full bg-white/15" />
            <span>{t(`daily.moments.${key}.label`)}</span>
          </div>
          <h3 className="mt-2.5 text-[20px] md:text-[22px] font-semibold tracking-tight leading-snug">
            {t(`daily.moments.${key}.title`)}
          </h3>
          <p className="mt-2.5 text-[14px] text-muted-foreground leading-relaxed">
            {t(`daily.moments.${key}.desc`)}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-[11.5px] text-foreground/65 italic">
            <span className="size-1 rounded-full bg-primary/70" />
            {t(`daily.moments.${key}.feeling`)}
          </div>
        </div>
      </div>

      {/* Visual */}
      <div className="lg:col-span-7">
        <MomentVisual momentKey={key} />
      </div>
    </div>
  );
}

function MomentVisual({ momentKey }: { momentKey: Moment["key"] }) {
  switch (momentKey) {
    case "morning":
      return <MorningVisual />;
    case "midday":
      return <MiddayVisual />;
    case "afternoon":
      return <AfternoonVisual />;
    case "evening":
      return <EveningVisual />;
  }
}

function Chrome({ label, children, status }: { label: string; children: ReactNode; status?: string }) {
  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.015]">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-white/12" />
          <span className="size-2 rounded-full bg-white/12" />
          <span className="size-2 rounded-full bg-white/12" />
          <span className="ml-3 text-[10.5px] font-mono text-muted-foreground">{label}</span>
        </div>
        {status && (
          <span className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-primary">
            <span className="size-1.5 rounded-full bg-primary animate-pulse" />
            {status}
          </span>
        )}
      </div>
      <div className="p-4 md:p-5">{children}</div>
    </div>
  );
}

/* ─────────────── MORNING ─────────────── */
function MorningVisual() {
  const { t } = useTranslation();
  const rows = [
    { time: "09:30", name: "Anna Müller", detail: t("daily.morning.r1"), status: "confirmed" },
    { time: "10:15", name: "Pedro García", detail: t("daily.morning.r2"), status: "confirmed" },
    { time: "11:00", name: "Sophie Laurent", detail: t("daily.morning.r3"), status: "pending" },
    { time: "12:30", name: "Marco Rossi", detail: t("daily.morning.r4"), status: "confirmed" },
  ];

  return (
    <Chrome label="loqora.app / today" status={t("industrySwitch.live") as string}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
            {t("daily.morning.eyebrow")}
          </div>
          <div className="text-[14px] font-semibold mt-0.5 tracking-tight">
            {t("daily.morning.dashboardTitle")}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary">
            <Check className="size-2.5" /> 3 {t("daily.morning.confirmed")}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-semibold text-foreground/75">
            <Clock className="size-2.5" /> 1 {t("daily.morning.pending")}
          </span>
        </div>
      </div>

      <ul className="divide-y divide-white/5 -mx-1">
        {rows.map((r) => (
          <li key={r.time} className="flex items-center gap-3 px-1 py-2.5">
            <span className="font-mono text-[12px] text-foreground/85 w-12 shrink-0">{r.time}</span>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-semibold truncate tracking-tight">{r.name}</div>
              <div className="text-[11px] text-muted-foreground truncate">{r.detail}</div>
            </div>
            <span
              className={`inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.1em] px-2 py-1 rounded-md border ${
                r.status === "confirmed"
                  ? "bg-primary/12 text-primary border-primary/25"
                  : "bg-white/[0.04] text-foreground/75 border-white/10"
              }`}
            >
              {r.status === "confirmed" ? <Check className="size-2.5" /> : <Clock className="size-2.5" />}
              {t(`industrySwitch.status.${r.status}`)}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="size-3.5 text-primary/80" /> {t("daily.morning.synced")}
        </span>
        <span className="inline-flex items-center gap-1.5 text-primary">
          <Check className="size-3.5" /> {t("daily.morning.ready")}
        </span>
      </div>
    </Chrome>
  );
}

/* ─────────────── MIDDAY ─────────────── */
function MiddayVisual() {
  const { t } = useTranslation();
  const bubbles = [
    { from: "system", text: t("daily.midday.b1") },
    { from: "client", text: t("daily.midday.b2") },
    { from: "system", text: t("daily.midday.b3") },
  ];
  const activity = [
    { icon: Check, text: t("daily.midday.a1"), time: "12:02" },
    { icon: RefreshCw, text: t("daily.midday.a2"), time: "12:08" },
    { icon: MessageCircle, text: t("daily.midday.a3"), time: "12:14" },
  ];

  return (
    <div className="grid sm:grid-cols-5 gap-4">
      <div className="sm:col-span-3">
        <Chrome label="whatsapp / business" status={t("industrySwitch.live") as string}>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="size-7 rounded-lg bg-primary/12 border border-primary/25 flex items-center justify-center">
              <MessageCircle className="size-3.5 text-primary" />
            </span>
            <div className="leading-tight">
              <div className="text-[12px] font-semibold tracking-tight">{t("daily.midday.client")}</div>
              <div className="text-[10px] text-muted-foreground">{t("daily.midday.via")}</div>
            </div>
          </div>
          <div className="space-y-2">
            {bubbles.map((b, i) => (
              <div
                key={i}
                className={`max-w-[88%] rounded-2xl px-3 py-2 text-[12px] leading-snug ${
                  b.from === "system"
                    ? "bg-white/[0.04] border border-white/10 text-foreground/90"
                    : "ml-auto bg-primary/12 border border-primary/25 text-foreground"
                }`}
              >
                {b.text}
              </div>
            ))}
          </div>
        </Chrome>
      </div>

      <div className="sm:col-span-2">
        <Chrome label="activity / live">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-3">
            <Activity className="size-3 text-primary" />
            {t("daily.midday.activity")}
          </div>
          <ul className="space-y-2.5">
            {activity.map((a, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="size-6 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <a.icon className="size-3 text-primary" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[11.5px] font-medium leading-snug">{a.text}</div>
                  <div className="text-[9.5px] font-mono text-muted-foreground mt-0.5">{a.time}</div>
                </div>
              </li>
            ))}
          </ul>
        </Chrome>
      </div>
    </div>
  );
}

/* ─────────────── AFTERNOON ─────────────── */
function AfternoonVisual() {
  const { t } = useTranslation();
  // Pending tasks shrinking through the day — bars
  const before = [78, 64, 52, 41, 30, 22, 16];

  return (
    <Chrome label="loqora.app / workflow" status={t("industrySwitch.live") as string}>
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        <Stat label={t("daily.afternoon.s1")} value="12" sub={t("daily.afternoon.s1sub")} />
        <Stat label={t("daily.afternoon.s2")} value="2" sub={t("daily.afternoon.s2sub")} accent />
        <Stat label={t("daily.afternoon.s3")} value="98%" sub={t("daily.afternoon.s3sub")} />
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
        <div className="flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-[0.14em] mb-3">
          <span className="text-muted-foreground">{t("daily.afternoon.chart")}</span>
          <span className="inline-flex items-center gap-1 text-primary">
            <ArrowRight className="size-2.5 rotate-45" /> {t("daily.afternoon.trend")}
          </span>
        </div>
        <div className="flex items-end gap-2 h-20">
          {before.map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
              <div
                className="w-full rounded-sm bg-primary/25 hover:bg-primary/40 transition"
                style={{ height: `${h}%` }}
              />
              <span className="text-[9px] font-mono text-muted-foreground">
                {String(8 + i).padStart(2, "0")}h
              </span>
            </div>
          ))}
        </div>
        <div className="text-[10.5px] text-muted-foreground mt-3 leading-snug">
          {t("daily.afternoon.note")}
        </div>
      </div>
    </Chrome>
  );
}

function Stat({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-3 ${
        accent
          ? "bg-primary/[0.05] border-primary/20"
          : "bg-white/[0.02] border-white/10"
      }`}
    >
      <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </div>
      <div className={`text-[20px] font-semibold tracking-tight mt-1 ${accent ? "text-primary" : ""}`}>
        {value}
      </div>
      <div className="text-[10px] text-muted-foreground mt-0.5">{sub}</div>
    </div>
  );
}

/* ─────────────── EVENING ─────────────── */
function EveningVisual() {
  const { t } = useTranslation();
  const summary = [
    { label: t("daily.evening.k1"), value: "24" },
    { label: t("daily.evening.k2"), value: "23" },
    { label: t("daily.evening.k3"), value: "96%" },
    { label: t("daily.evening.k4"), value: "5.6h" },
  ];
  const logs = [
    { text: t("daily.evening.l1"), time: "19:02", icon: Check },
    { text: t("daily.evening.l2"), time: "19:18", icon: Calendar },
    { text: t("daily.evening.l3"), time: "19:34", icon: MessageCircle },
  ];

  return (
    <Chrome label="loqora.app / summary" status={t("industrySwitch.synced") as string}>
      <div className="flex items-center justify-between mb-3">
        <div className="text-[14px] font-semibold tracking-tight">{t("daily.evening.title")}</div>
        <span className="text-[10px] font-mono text-muted-foreground">19:45</span>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-4">
        {summary.map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-white/10 bg-white/[0.02] px-2.5 py-2"
          >
            <div className="text-[16px] font-semibold tracking-tight">{s.value}</div>
            <div className="text-[9.5px] text-muted-foreground mt-0.5 leading-tight">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-2.5">
          {t("daily.evening.logs")}
        </div>
        <ul className="space-y-1.5">
          {logs.map((l, i) => (
            <li
              key={i}
              className="flex items-center gap-2.5 rounded-md bg-white/[0.02] border border-white/5 px-2.5 py-1.5"
            >
              <span className="size-5 rounded bg-primary/12 border border-primary/20 flex items-center justify-center shrink-0">
                <l.icon className="size-2.5 text-primary" />
              </span>
              <span className="text-[11.5px] flex-1 truncate">{l.text}</span>
              <span className="text-[9.5px] font-mono text-muted-foreground">{l.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </Chrome>
  );
}
