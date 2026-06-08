import { useTranslation } from "react-i18next";
import {
  Calendar,
  Bell,
  MessageCircle,
  RefreshCw,
  CheckCircle2,
  Clock,
  Activity,
  Eye,
  GitBranch,
  Layers,
  Search,
  ChevronRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const appointments = [
  { time: "09:00", name: "Anna Müller", channel: "WhatsApp", status: "confirmed" },
  { time: "10:30", name: "Pedro García", channel: "Reminder", status: "pending" },
  { time: "12:15", name: "Sophie Laurent", channel: "Rescheduled", status: "reschedule" },
  { time: "14:00", name: "Marco Rossi", channel: "CRM synced", status: "confirmed" },
  { time: "16:30", name: "Lia Andersen", channel: "WhatsApp", status: "confirmed" },
];

const activity = [
  { time: "08:12", Icon: CheckCircle2, key: "a1" },
  { time: "08:47", Icon: MessageCircle, key: "a2" },
  { time: "09:21", Icon: Bell, key: "a3" },
  { time: "10:04", Icon: RefreshCw, key: "a4" },
  { time: "10:38", Icon: CheckCircle2, key: "a5" },
];

const blocks = [
  { key: "visibility", Icon: Eye },
  { key: "scheduling", Icon: Calendar },
  { key: "realtime", Icon: Activity },
  { key: "fragmentation", Icon: Layers },
];

const statusStyles: Record<string, string> = {
  confirmed: "bg-primary/12 text-primary border-primary/25",
  pending: "bg-muted-foreground/10 text-muted-foreground border-white/10",
  reschedule: "bg-foreground/[0.06] text-foreground/80 border-white/10",
};

export function ControlCenter() {
  const { t } = useTranslation();

  return (
    <section
      id="control-center"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[70%] h-[55%] bg-primary/[0.035] blur-[160px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("control.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("control.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("control.subtitle")}
          </p>
        </div>

        {/* Dashboard mockup */}
        <div className="mt-14 relative glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden">
          {/* Window chrome */}
          <div className="flex items-center justify-between gap-4 px-5 md:px-6 py-3.5 border-b border-white/[0.05] bg-white/[0.015]">
            <div className="hidden sm:flex flex-1 mx-4 max-w-md items-center gap-2 rounded-md border border-white/[0.06] bg-background/40 px-3 py-1.5">
              <Search className="size-3 text-muted-foreground/60" />
              <span className="text-[11px] text-muted-foreground/60">
                {t("control.chrome.search")}
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] text-primary/80">
              <span className="size-1.5 rounded-full bg-primary animate-pulse" />
              {t("control.chrome.live")}
            </div>
          </div>

          <div className="grid lg:grid-cols-[200px_1fr] gap-0">
            {/* Sidebar */}
            <aside className="hidden lg:block border-r border-white/[0.05] p-4 space-y-1">
              {[
                { Icon: Calendar, key: "appointments", active: true },
                { Icon: MessageCircle, key: "messages" },
                { Icon: Bell, key: "reminders" },
                { Icon: GitBranch, key: "workflows" },
                { Icon: RefreshCw, key: "sync" },
              ].map(({ Icon, key, active }) => (
                <div
                  key={key}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] ${
                    active
                      ? "bg-primary/[0.08] text-foreground border border-primary/15"
                      : "text-muted-foreground/80 hover:bg-white/[0.02]"
                  }`}
                >
                  <Icon className="size-3.5" />
                  <span className="flex-1">{t(`control.sidebar.${key}`)}</span>
                  {active && <ChevronRight className="size-3 text-primary/70" />}
                </div>
              ))}

              <div className="mt-6 pt-4 border-t border-white/[0.05] space-y-2">
                {(["confirmed", "pending", "load"] as const).map((k) => (
                  <div key={k} className="flex items-center justify-between text-[10.5px]">
                    <span className="text-muted-foreground/70 uppercase tracking-[0.12em]">
                      {t(`control.side.${k}.label`)}
                    </span>
                    <span className="tabular-nums text-foreground/80">
                      {t(`control.side.${k}.value`)}
                    </span>
                  </div>
                ))}
              </div>
            </aside>

            {/* Main panel */}
            <div className="p-5 md:p-7">
              {/* Top stat strip */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {(["scheduled", "confirmed", "reminders", "pending"] as const).map((k) => (
                  <div
                    key={k}
                    className="rounded-xl border border-white/[0.05] bg-white/[0.015] p-3.5"
                  >
                    <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground/70">
                      {t(`control.kpi.${k}.label`)}
                    </div>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-[18px] font-semibold tabular-nums">
                        {t(`control.kpi.${k}.value`)}
                      </span>
                      <span className="text-[10px] text-primary/70 tabular-nums">
                        {t(`control.kpi.${k}.delta`)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Two-column content */}
              <div className="mt-5 grid lg:grid-cols-[1.4fr_1fr] gap-5">
                {/* Appointments table */}
                <div className="rounded-xl border border-white/[0.05] bg-white/[0.012] overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.05]">
                    <div className="text-[12px] font-medium text-foreground/90">
                      {t("control.table.title")}
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground/60">
                      {t("control.table.today")}
                    </div>
                  </div>
                  <ul className="divide-y divide-white/[0.04]">
                    {appointments.map((r) => (
                      <li
                        key={r.time + r.name}
                        className="grid grid-cols-[52px_1fr_auto] items-center gap-3 px-4 py-3"
                      >
                        <span className="text-[11.5px] tabular-nums text-muted-foreground/80">
                          {r.time}
                        </span>
                        <div className="min-w-0">
                          <div className="text-[12.5px] text-foreground/90 truncate">
                            {r.name}
                          </div>
                          <div className="text-[10.5px] text-muted-foreground/70 truncate">
                            {r.channel}
                          </div>
                        </div>
                        <span
                          className={`text-[10px] uppercase tracking-[0.12em] border rounded-full px-2 py-0.5 ${statusStyles[r.status]}`}
                        >
                          {t(`control.status.${r.status}`)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right column: chat + activity */}
                <div className="space-y-5">
                  {/* Communication preview */}
                  <div className="rounded-xl border border-white/[0.05] bg-white/[0.012] p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-[12px] font-medium text-foreground/90">
                        {t("control.chat.title")}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] text-primary/80">
                        <MessageCircle className="size-3" />
                        WhatsApp
                      </span>
                    </div>
                    <div className="mt-3 space-y-1.5">
                      <div className="max-w-[85%] rounded-xl rounded-bl-sm bg-white/[0.04] px-2.5 py-1.5 text-[11.5px] text-foreground/85">
                        {t("control.chat.m1")}
                      </div>
                      <div className="ml-auto max-w-[60%] rounded-xl rounded-br-sm bg-primary/15 px-2.5 py-1.5 text-[11.5px] text-foreground">
                        {t("control.chat.m2")}
                      </div>
                      <div className="max-w-[80%] rounded-xl rounded-bl-sm bg-white/[0.04] px-2.5 py-1.5 text-[11.5px] text-foreground/85">
                        {t("control.chat.m3")}
                      </div>
                    </div>
                  </div>

                  {/* Activity feed */}
                  <div className="rounded-xl border border-white/[0.05] bg-white/[0.012] p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-[12px] font-medium text-foreground/90">
                        {t("control.activity.title")}
                      </div>
                      <Clock className="size-3 text-muted-foreground/60" />
                    </div>
                    <ul className="mt-3 space-y-2">
                      {activity.map(({ time, Icon, key }) => (
                        <li key={key} className="flex items-center gap-2.5">
                          <span className="inline-flex size-6 items-center justify-center rounded-md bg-primary/10 text-primary">
                            <Icon className="size-3" />
                          </span>
                          <span className="text-[11.5px] text-foreground/85 flex-1 truncate">
                            {t(`control.activity.${key}`)}
                          </span>
                          <span className="text-[10.5px] tabular-nums text-muted-foreground/60">
                            {time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 control blocks */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {blocks.map(({ key, Icon }) => (
            <article
              key={key}
              className="glass-card rounded-2xl p-6 border-white/[0.06] bg-white/[0.015]"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary">
                <Icon className="size-4" />
              </span>
              <h3 className="mt-4 text-[1.05rem] font-semibold tracking-[-0.01em]">
                {t(`control.blocks.${key}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
                {t(`control.blocks.${key}.description`)}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
