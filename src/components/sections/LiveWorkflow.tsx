import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import {
  Bell,
  Calendar,
  Check,
  CheckCheck,
  Clock,
  Database,
  MessageCircle,
  RefreshCw,
  Signal,
  Wifi,
  Battery,
  ArrowRight,
  Activity,
  ChevronLeft,
  Phone as PhoneIcon,
  Video,
  MoreVertical,
  Smile,
  Paperclip,
  Mic,
  Camera,
  BadgeCheck,
  Plus,
} from "lucide-react";

// 4 synchronized states between dashboard ↔ mobile
// 4 synchronized steps — same client (Marta García) across dashboard ↔ WhatsApp
const STATES = [
  { key: "pending", label: "Appointment" },
  { key: "reminder", label: "Reminder" },
  { key: "waiting", label: "Awaiting" },
  { key: "confirmed", label: "Confirmed" },
] as const;
type StateKey = (typeof STATES)[number]["key"];

export function LiveWorkflow() {
  const { t } = useTranslation();
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % STATES.length), 2800);
    return () => clearInterval(id);
  }, []);

  const active: StateKey = STATES[step].key;

  return (
    <section id="workflow" className="py-16 md:py-20 relative">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid lg:grid-cols-[0.92fr_1.08fr] gap-10 lg:gap-14 items-center">
          {/* LEFT — copy + compact workflow */}
          <div className="relative">
            <div
              className="inline-flex items-center glass rounded-full px-3 py-1 text-xs text-primary font-semibold uppercase tracking-wider"
              style={{ gap: "10px" }}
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
              {t("workflow.eyebrow")}
            </div>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight leading-[1.05]">
              {t("workflow.title")}
            </h2>
            <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
              {t("workflow.subtitle")}
            </p>

            {/* Compact 4-step workflow */}
            <div className="mt-8 max-w-lg">
              <div className="flex items-center">
                {STATES.map((s, i) => {
                  const isActive = i === step;
                  const isDone = i < step;
                  return (
                    <div key={s.key} className="flex items-center flex-1 last:flex-none min-w-0">
                      <div className="flex flex-col items-center gap-2 shrink-0">
                        <div
                          className={`size-8 rounded-full flex items-center justify-center border transition-all duration-500 ${
                            isActive
                              ? "bg-primary text-primary-foreground border-primary scale-110 shadow-[0_0_22px_-2px_oklch(0.85_0.18_150/0.65)]"
                              : isDone
                                ? "bg-primary/20 text-primary border-primary/40"
                                : "bg-white/[0.03] text-foreground/40 border-white/10"
                          }`}
                        >
                          {isDone ? (
                            <Check className="size-3.5" />
                          ) : (
                            <span className="text-[11px] font-bold">{i + 1}</span>
                          )}
                        </div>
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap transition ${
                            isActive ? "text-primary" : "text-muted-foreground"
                          }`}
                        >
                          {t(`workflow.states.${s.key}`, s.label)}
                        </span>
                      </div>
                      {i < STATES.length - 1 && (
                        <div className="h-px flex-1 -mt-6 mx-2 bg-white/10 relative overflow-hidden rounded-full">
                          <div
                            className={`absolute inset-y-0 left-0 bg-primary transition-all duration-700 ${
                              i < step ? "w-full" : "w-0"
                            }`}
                          />
                          {i === step && (
                            <div className="absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-primary to-transparent animate-[lw-shimmer_1.8s_ease-in-out_infinite]" />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Micro labels */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
              {["confirmation", "reminder", "sync", "crm", "confirmed"].map((k) => (
                <div
                  key={k}
                  className="flex items-center gap-2 text-[11.5px] font-medium text-foreground/70"
                >
                  <div className="size-1.5 rounded-full bg-primary/70" />
                  <span>{t(`workflow.micro.${k}`)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — live dashboard with overlapping phone */}
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-8 -z-10 bg-[radial-gradient(ellipse_at_center,oklch(0.72_0.18_250/0.10),transparent_70%)] blur-2xl"
            />
            <Dashboard active={active} t={t} />
            <div className="hidden lg:block absolute -bottom-10 -right-6 pointer-events-none origin-bottom-right scale-[0.62] xl:scale-75 z-10">
              <Phone active={active} t={t} />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes lw-shimmer {
          0% { transform: translateX(0%); }
          100% { transform: translateX(400%); }
        }
      `}</style>
    </section>
  );
}


/* ─────────── Business dashboard ─────────── */
function Dashboard({ active, t }: { active: StateKey; t: any }) {
  const idx = STATES.findIndex((s) => s.key === active);
  const confirmedCount = active === "confirmed" ? 3 : 2;
  const pendingCount = active === "confirmed" ? 1 : 2;

  return (
    <div className="glass-card rounded-2xl p-5 md:p-6">
      {/* Window chrome */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="ml-3 text-[11px] font-mono text-muted-foreground">loqora.app / operations</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-primary/15 text-primary border-primary/30">
            <Activity className="size-2.5" />
            {t("workflow.badge.live")}
          </span>
        </div>
      </div>

      {/* Header strip */}
      <div className="mt-5 flex items-center justify-between">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {t("workflow.dashboard.today")}
          </div>
          <h3 className="mt-1 text-xl font-semibold tracking-tight">{t("workflow.dashboard.title")}</h3>
        </div>
        <div className="flex items-center gap-2">
          <Kpi label={t("workflow.dashboard.confirmed")} value={String(confirmedCount)} tone="primary" />
          <Kpi label={t("workflow.dashboard.pending")} value={String(pendingCount)} tone="neutral" />
        </div>
      </div>

      {/* Appointment rows */}
      <div className="mt-5 space-y-2">
        <AppointmentRow
          time="09:30"
          name="Marta García"
          desc={t("workflow.dashboard.row1desc")}
          status={active === "confirmed" ? "ok" : active === "pending" ? "wait" : "sent"}
          highlight={active !== "confirmed"}
          t={t}
        />
        <AppointmentRow
          time="11:00"
          name="Jordi Puig"
          desc={t("workflow.dashboard.row2desc")}
          status="ok"
          t={t}
        />
        <AppointmentRow
          time="13:15"
          name="Anna Soler"
          desc={t("workflow.dashboard.row3desc")}
          status="wait"
          t={t}
        />
        <AppointmentRow
          time="16:30"
          name="Marc Torres"
          desc={t("workflow.dashboard.row4desc")}
          status="ok"
          t={t}
        />
      </div>

      {/* Activity feed — max 3 events */}
      <div className="mt-5 pt-5 border-t border-white/10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {t("workflow.dashboard.activity")}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[10px] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary animate-pulse" />
            {t("workflow.dashboard.live", "Live")}
          </span>
        </div>

        <div className="space-y-1.5">
          <FeedItem
            time="09:24"
            icon={<Bell className="size-3" />}
            label={t("workflow.feed.reminder")}
            on={idx >= 1}
            fresh={active === "reminder"}
            freshLabel={t("workflow.badge.new")}
          />
          <FeedItem
            time="09:25"
            icon={<Check className="size-3" />}
            label={t("workflow.feed.confirmed")}
            on={idx >= 2}
            fresh={active === "waiting"}
            freshLabel={t("workflow.badge.new")}
          />
          <FeedItem
            time="09:25"
            icon={<RefreshCw className="size-3" />}
            label={t("workflow.feed.updated")}
            on={idx >= 3}
            fresh={active === "confirmed"}
            freshLabel={t("workflow.badge.new")}
          />
        </div>
      </div>

      {/* Sync footer */}
      <div className="mt-4 flex items-center justify-between text-[10.5px] text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-primary animate-pulse" />
          WhatsApp · Calendar · CRM
        </span>
        <span>{t("workflow.dashboard.synced")}</span>
      </div>
    </div>
  );
}

function Kpi({ label, value, tone }: { label: string; value: string; tone: "primary" | "neutral" }) {
  return (
    <div
      className={`rounded-lg border px-2.5 py-1.5 ${
        tone === "primary"
          ? "border-primary/25 bg-primary/10"
          : "border-white/10 bg-white/[0.02]"
      }`}
    >
      <div className={`text-[15px] font-bold leading-none ${tone === "primary" ? "text-primary" : "text-foreground"}`}>
        {value}
      </div>
      <div className="text-[9px] uppercase tracking-wider text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

function AppointmentRow({
  time,
  name,
  desc,
  status,
  highlight = false,
  t,
}: {
  time: string;
  name: string;
  desc: string;
  status: "ok" | "now" | "wait" | "sent";
  highlight?: boolean;
  t: any;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-all duration-500 ${
        highlight
          ? "border-primary/40 bg-primary/[0.06]"
          : "border-white/10 bg-white/[0.02]"
      }`}
    >
      <div className="text-[11px] font-mono text-muted-foreground w-12 shrink-0">{time}</div>
      <div className="flex-1 min-w-0">
        <div className="text-[12.5px] font-semibold truncate">{name}</div>
        <div className="text-[10.5px] text-muted-foreground truncate">{desc}</div>
      </div>
      <StatusBadge status={status} t={t} />
    </div>
  );
}

function StatusBadge({ status, t }: { status: "ok" | "now" | "wait" | "sent"; t: any }) {
  if (status === "ok") {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-primary/15 text-primary border-primary/30">
        <Check className="size-2.5" />
        {t("workflow.badge.confirmed")}
      </span>
    );
  }
  if (status === "now") {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-primary/20 text-primary border-primary/40 animate-pulse">
        <RefreshCw className="size-2.5" />
        {t("workflow.badge.updating")}
      </span>
    );
  }
  if (status === "sent") {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-amber-400/10 text-amber-300 border-amber-300/30">
        <Bell className="size-2.5" />
        {t("workflow.badge.reminderSent")}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-white/5 text-foreground/70 border-white/10">
      <Clock className="size-2.5" />
      {t("workflow.badge.pending")}
    </span>
  );
}

function ActivityItem({
  icon,
  label,
  time,
  on,
}: {
  icon: React.ReactNode;
  label: string;
  time: string;
  on: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 transition-all duration-500 ${
        on ? "border-primary/25 bg-primary/[0.05]" : "border-white/10 bg-white/[0.02]"
      }`}
    >
      <div
        className={`size-6 rounded-md border flex items-center justify-center shrink-0 ${
          on ? "bg-primary/15 border-primary/30 text-primary" : "bg-white/5 border-white/10 text-foreground/60"
        }`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[11px] font-semibold truncate">{label}</div>
      </div>
      <span className="text-[10px] font-mono text-muted-foreground">{time}</span>
      {on && <ArrowRight className="size-3 text-primary" />}
    </div>
  );
}

function FeedItem({
  icon,
  label,
  time,
  on,
  fresh = false,
  freshLabel = "New",
}: {
  icon: React.ReactNode;
  label: string;
  time: string;
  on: boolean;
  fresh?: boolean;
  freshLabel?: string;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-lg border px-3 py-2 transition-all duration-500 ${
        fresh
          ? "border-primary/40 bg-primary/[0.08] shadow-[0_0_0_1px_oklch(0.85_0.18_150/0.15)]"
          : on
            ? "border-primary/20 bg-primary/[0.04]"
            : "border-white/10 bg-white/[0.015] opacity-55"
      }`}
    >
      <span className="text-[10px] font-mono text-muted-foreground tabular-nums w-9 shrink-0">
        {time}
      </span>
      <div
        className={`size-5 rounded-md border flex items-center justify-center shrink-0 ${
          on ? "bg-primary/15 border-primary/30 text-primary" : "bg-white/5 border-white/10 text-foreground/40"
        }`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0 text-[11.5px] font-medium truncate text-foreground/90">
        {label}
      </div>
      {fresh && (
        <span className="text-[9px] font-bold uppercase tracking-wider text-primary flex items-center gap-1">
          <span className="size-1.5 rounded-full bg-primary animate-pulse" />
          {freshLabel}
        </span>
      )}
    </div>
  );
}

/* ─────────── iPhone Pro mockup ─────────── */
function Phone({ active, t }: { active: StateKey; t: any }) {
  const showReminder = active !== "pending";
  const showUserConfirm = active === "waiting" || active === "confirmed";
  const showConfirmed = active === "confirmed";
  const highlightConfirm = active === "reminder";

  return (
    <div className="relative w-[284px] md:w-[300px]">
      {/* Ambient glow behind the device */}
      <div
        aria-hidden
        className="absolute -inset-12 -z-10 bg-[radial-gradient(closest-side,oklch(0.85_0.18_150/0.20),transparent_70%)] blur-3xl"
      />

      {/* Visual link from dashboard → phone */}
      <div className="absolute -left-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-1.5">
        <div className="h-16 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
        <div className="size-1.5 rounded-full bg-primary shadow-[0_0_10px_2px_oklch(0.85_0.18_150/0.55)] animate-pulse" />
        <div className="h-16 w-px bg-gradient-to-b from-primary/50 via-transparent to-transparent" />
      </div>

      {/* Titanium outer frame */}
      <div
        className="relative rounded-[2.75rem] p-[2.5px] shadow-[0_55px_90px_-25px_rgba(0,0,0,0.95),0_25px_45px_-15px_rgba(0,0,0,0.7),0_0_0_0.5px_rgba(255,255,255,0.06)]"
        style={{
          background:
            "conic-gradient(from 210deg at 50% 50%,#2b2d31 0deg,#1a1c20 60deg,#5a5d63 130deg,#1c1e22 200deg,#3d4046 280deg,#1a1c20 340deg,#2b2d31 360deg)",
        }}
      >
        {/* Inner micro bevel highlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[2.75rem] z-20"
          style={{
            boxShadow:
              "inset 0 0 0 0.5px rgba(255,255,255,0.08), inset 0 1px 1px rgba(255,255,255,0.10), inset 0 -1px 1px rgba(0,0,0,0.5)",
          }}
        />

        {/* Side buttons — titanium machined feel */}
        <span className="absolute left-[-1.5px] top-[88px] h-[26px] w-[2.5px] rounded-l-[2px] bg-gradient-to-r from-[#1a1c20] via-[#4a4d54] to-[#2a2d33] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]" />
        <span className="absolute left-[-1.5px] top-[128px] h-[44px] w-[2.5px] rounded-l-[2px] bg-gradient-to-r from-[#1a1c20] via-[#4a4d54] to-[#2a2d33] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]" />
        <span className="absolute left-[-1.5px] top-[184px] h-[44px] w-[2.5px] rounded-l-[2px] bg-gradient-to-r from-[#1a1c20] via-[#4a4d54] to-[#2a2d33] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]" />
        <span className="absolute right-[-1.5px] top-[112px] h-[68px] w-[2.5px] rounded-r-[2px] bg-gradient-to-l from-[#1a1c20] via-[#4a4d54] to-[#2a2d33] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]" />

        {/* Inner bezel (true black gap) */}
        <div className="relative rounded-[2.55rem] p-[2px] bg-black">
          {/* Screen */}
          <div className="relative rounded-[2.4rem] overflow-hidden bg-[#101D24]">
            {/* Diagonal glass reflection */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-30 mix-blend-screen opacity-[0.10]"
              style={{
                background:
                  "linear-gradient(125deg,rgba(255,255,255,0.55) 0%,rgba(255,255,255,0) 28%,rgba(255,255,255,0) 68%,rgba(255,255,255,0.20) 100%)",
              }}
            />
            {/* Top edge light catch */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-px left-[18%] right-[18%] h-px z-30 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />
            {/* Subtle inner vignette */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                boxShadow:
                  "inset 0 0 24px rgba(0,0,0,0.18), inset 0 0 0 0.5px rgba(255,255,255,0.03)",
              }}
            />

            {/* Status bar */}
            <div className="relative flex items-center justify-between px-7 pt-[14px] pb-[6px] text-[11px] font-semibold text-white tracking-tight">
              <span className="tabular-nums leading-none">9:41</span>

              {/* Dynamic Island */}
              <div
                aria-hidden
                className="absolute left-1/2 -translate-x-1/2 top-[10px] h-[28px] w-[96px] rounded-full"
                style={{
                  background: "#000",
                  boxShadow:
                    "inset 0 0 0 0.5px rgba(255,255,255,0.04), 0 1px 1px rgba(0,0,0,0.6)",
                }}
              >
                {/* camera lens */}
                <span
                  className="absolute right-3 top-1/2 -translate-y-1/2 size-[7px] rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, #1f2b2a 0%, #050807 60%, #000 100%)",
                    boxShadow: "inset 0 0 0 0.5px rgba(255,255,255,0.08)",
                  }}
                >
                  <span className="absolute left-[1.5px] top-[1.5px] size-[2px] rounded-full bg-[#3a4d4a]" />
                </span>
                {/* tiny sensor */}
                <span className="absolute left-3 top-1/2 -translate-y-1/2 size-[3px] rounded-full bg-[#0d1a14]" />
              </div>

              <div className="flex items-center gap-[5px] text-white">
                <Signal className="size-[11px]" strokeWidth={2.5} />
                <Wifi className="size-[11px]" strokeWidth={2.5} />
                <Battery className="size-[14px]" strokeWidth={2.2} />
              </div>
            </div>

            {/* WhatsApp header — authentic */}
            <div className="flex items-center gap-2 px-2.5 pt-2.5 pb-2 bg-[#243640] border-b border-black/30">
              <ChevronLeft className="size-4 text-white/90 -mr-1 shrink-0" strokeWidth={2.5} />
              {/* Avatar */}
              <div className="relative size-9 rounded-full overflow-hidden shrink-0 shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.08)]">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg,#34c759 0%,#128C7E 55%,#075E54 100%)",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-white text-[12px] font-semibold tracking-tight">
                  LB
                </div>
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 45%)",
                  }}
                />
              </div>
              <div className="flex-1 min-w-0 leading-tight">
                <div className="flex items-center gap-1">
                  <span className="text-[13px] font-semibold text-white truncate">
                    {t("workflow.chat.botName")}
                  </span>
                  <BadgeCheck className="size-3 text-[#53BDEB] shrink-0" strokeWidth={2.5} />
                </div>
                <div className="text-[10.5px] text-[#8696A0] mt-[1px]">{t("workflow.chat.online")}</div>
              </div>
              <div className="flex items-center gap-[14px] text-white/85 pr-1">
                <Video className="size-[15px]" strokeWidth={2} />
                <PhoneIcon className="size-[13px]" strokeWidth={2} />
                <MoreVertical className="size-[15px]" strokeWidth={2} />
              </div>
            </div>

            {/* Chat */}
            <div
              className="relative px-2.5 py-3 space-y-[6px] min-h-[370px]"
              style={{
                backgroundColor: "#101D24",
                backgroundImage: `
                  radial-gradient(circle at 20% 10%, rgba(255,255,255,0.022) 0, transparent 35%),
                  radial-gradient(circle at 80% 80%, rgba(37,211,102,0.035) 0, transparent 40%),
                  url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'><g fill='%23ffffff' fill-opacity='0.012'><circle cx='15' cy='15' r='1'/><circle cx='45' cy='35' r='1'/><circle cx='30' cy='50' r='1'/></g></svg>")
                `,
              }}
            >
              {/* Date divider */}
              <div className="flex justify-center pb-1">
                <span className="text-[10px] font-medium text-[#8696A0] bg-[#182229] px-2 py-[3px] rounded-md shadow-[0_1px_0.5px_rgba(0,0,0,0.2)]">
                  {t("workflow.chat.today")}
                </span>
              </div>

              {/* Encryption notice */}
              <div className="flex justify-center pb-1">
                <span className="text-[9.5px] text-[#FFD279]/90 bg-[#182229] px-2 py-[3px] rounded-md text-center max-w-[220px] leading-tight">
                  {t("workflow.chat.encryption")}
                </span>
              </div>

              {/* Bot reminder */}
              <WaBubble side="left" visible={showReminder}>
                <div className="font-semibold text-[12px] text-[#53BDEB] mb-[2px]">
                  {t("workflow.chat.botName")}
                </div>
                <div className="text-[12px] text-white/95 leading-snug">
                  {t("workflow.chat.greetingPre")}
                  <span className="font-semibold">09:30</span>
                  {t("workflow.chat.greetingPost")}
                </div>
                <div className="mt-1 text-[11px] text-white/75 leading-snug">
                  {t("workflow.chat.replyHelp")}
                </div>
                <WaMeta time="09:24" />
              </WaBubble>

              {/* Quick reply buttons */}
              {showReminder && (
                <div className="flex justify-start">
                  <div className="flex flex-col w-[78%] rounded-[7px] overflow-hidden bg-[#243640] shadow-[0_1px_0.5px_rgba(0,0,0,0.2)]">
                    <QuickReply label={t("workflow.chat.confirm")} highlight={highlightConfirm} />
                    <div className="h-px bg-white/[0.06]" />
                    <QuickReply label={t("workflow.chat.reschedule")} />
                    <div className="h-px bg-white/[0.06]" />
                    <QuickReply label={t("workflow.chat.cancel")} />
                  </div>
                </div>
              )}

              {/* User confirm bubble */}
              <WaBubble side="right" visible={showUserConfirm}>
                <span className="text-[12px] font-medium">{t("workflow.chat.userReply")}</span>
                <WaMeta time="09:25" read mine />
              </WaBubble>

              {/* Final confirmation */}
              {showConfirmed && (
                <WaBubble side="left" visible>
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#25D366]">
                    <Check className="size-3" strokeWidth={3} />
                    {t("workflow.chat.confirmedTitle")}
                  </div>
                  <div className="text-white/85 text-[11.5px] mt-[2px] leading-snug">
                    {t("workflow.chat.confirmedDesc")}
                  </div>
                  <WaMeta time="09:25" />
                </WaBubble>
              )}
            </div>

            {/* Input bar */}
            <div className="px-2 pt-1.5 pb-2 bg-[#101D24] flex items-end gap-1.5">
              <div className="flex-1 min-h-[36px] rounded-[20px] bg-[#243640] flex items-center pl-2.5 pr-2 gap-2">
                <Smile className="size-[17px] text-[#8696A0] shrink-0" strokeWidth={2} />
                <span className="flex-1 text-[12px] text-[#8696A0]">{t("workflow.chat.placeholder")}</span>
                <Paperclip className="size-[16px] text-[#8696A0] -rotate-45 shrink-0" strokeWidth={2} />
                <Camera className="size-[16px] text-[#8696A0] shrink-0" strokeWidth={2} />
              </div>
              <div
                className="size-9 rounded-full flex items-center justify-center shrink-0"
                style={{
                  background: "linear-gradient(180deg,#21BA5C 0%,#128C46 100%)",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.18)",
                }}
              >
                <Mic className="size-[16px] text-white" strokeWidth={2.2} />
              </div>
            </div>

            {/* Home indicator */}
            <div className="flex justify-center py-[10px] bg-[#101D24]">
              <span className="h-[3.5px] w-[110px] rounded-full bg-white/55" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating label */}
      <div className="mt-4 flex items-center justify-center gap-2 text-[10.5px] text-muted-foreground">
        <div className="size-1.5 rounded-full bg-primary animate-pulse" />
        {t("workflow.phone.label")}
      </div>
    </div>
  );
}

function WaBubble({
  side,
  visible,
  children,
}: {
  side: "left" | "right";
  visible: boolean;
  children: React.ReactNode;
}) {
  if (!visible) return null;
  const isRight = side === "right";
  return (
    <div className={`flex ${isRight ? "justify-end" : "justify-start"} animate-fade-in`}>
      <div
        className={`relative max-w-[80%] px-[9px] pt-[5px] pb-[4px] shadow-[0_1px_0.5px_rgba(0,0,0,0.20)] ${
          isRight
            ? "bg-[#005C4B] text-white rounded-[7px] rounded-tr-[2px] mr-[6px]"
            : "bg-[#243640] text-white rounded-[7px] rounded-tl-[2px] ml-[6px]"
        }`}
      >
        {/* Bubble tail */}
        <span
          aria-hidden
          className={`absolute top-0 size-0 ${
            isRight
              ? "right-[-6px] border-t-[6px] border-t-[#005C4B] border-l-[6px] border-l-transparent"
              : "left-[-6px] border-t-[6px] border-t-[#243640] border-r-[6px] border-r-transparent"
          }`}
        />
        {children}
      </div>
    </div>
  );
}

function QuickReply({ label, highlight = false }: { label: string; highlight?: boolean }) {
  return (
    <button
      className={`flex items-center justify-center gap-2 px-3 py-[9px] text-[12.5px] font-medium transition-colors ${
        highlight
          ? "text-[#53BDEB] bg-[#53BDEB]/[0.08]"
          : "text-[#53BDEB] hover:bg-white/[0.03]"
      }`}
    >
      <Plus className="size-[13px]" strokeWidth={2.5} />
      <span>{label}</span>
    </button>
  );
}

function WaMeta({ time, read, mine }: { time: string; read?: boolean; mine?: boolean }) {
  return (
    <div className="mt-[1px] flex items-center justify-end gap-[3px] text-[9.5px] text-white/55 leading-none">
      <span className="tabular-nums">{time}</span>
      {mine && (read
        ? <CheckCheck className="size-[12px] text-[#53BDEB]" strokeWidth={2.5} />
        : <Check className="size-[11px] text-white/55" strokeWidth={2.5} />
      )}
    </div>
  );
}
