import { useEffect, useState } from "react";
import {
  Building2,
  Users,
  MessageCircle,
  LineChart,
  CheckCircle2,
  Bell,
  CalendarCheck,
  Inbox,
  Activity,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Scene = {
  title: string;
  subtitle: string;
  Icon: LucideIcon;
  body: React.ReactNode;
};

function ReceptionScene() {
  const items = [
    { t: "09:00", who: "M. Vidal", status: "Checked in" },
    { t: "09:30", who: "A. Roca", status: "Confirmed" },
    { t: "10:00", who: "L. Serra", status: "On the way" },
    { t: "10:30", who: "J. Puig", status: "Confirmed" },
  ];
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-3">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
        <span>Front desk · today</span>
        <span className="inline-flex items-center gap-1.5 text-primary/85">
          <span className="size-1.5 rounded-full bg-emerald-400/80" />
          Quiet
        </span>
      </div>
      <div className="mt-3 space-y-1.5">
        {items.map((i) => (
          <div
            key={i.t}
            className="flex items-center justify-between rounded-md border border-white/[0.05] bg-white/[0.02] px-2.5 py-1.5"
          >
            <div className="flex items-center gap-3">
              <span className="text-[10.5px] tabular-nums text-muted-foreground/70">{i.t}</span>
              <span className="text-[11px] text-foreground/85">{i.who}</span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.14em] text-primary/80">
              {i.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TeamScene() {
  const rows = [
    { name: "Anna", role: "Coordination", load: 38 },
    { name: "Marc", role: "Scheduling", load: 52 },
    { name: "Júlia", role: "Client comms", load: 44 },
  ];
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-3">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
        <span>Team rhythm</span>
        <span className="text-muted-foreground/60">Synchronized</span>
      </div>
      <div className="mt-3 space-y-2.5">
        {rows.map((r) => (
          <div key={r.name}>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-foreground/85">
                {r.name} · <span className="text-muted-foreground/70">{r.role}</span>
              </span>
              <span className="text-[10px] tabular-nums text-muted-foreground/60">{r.load}%</span>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
              <div
                className="h-full rounded-full bg-primary/40"
                style={{ width: `${r.load}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClientScene() {
  const messages = [
    { dir: "out", text: "Your appointment is confirmed for Tue 10:30.", t: "09:14" },
    { dir: "in", text: "Perfect, thank you.", t: "09:15" },
    { dir: "out", text: "Reminder sent 24h before.", t: "Mon" },
  ];
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-3">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
        <span>Client thread</span>
        <span className="text-muted-foreground/60">WhatsApp</span>
      </div>
      <div className="mt-3 space-y-1.5">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${m.dir === "out" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[78%] rounded-md px-2.5 py-1.5 text-[11px] leading-snug border ${
                m.dir === "out"
                  ? "bg-primary/[0.08] border-primary/20 text-foreground/90"
                  : "bg-white/[0.03] border-white/[0.05] text-foreground/85"
              }`}
            >
              {m.text}
              <span className="ml-2 text-[9px] tabular-nums text-muted-foreground/60">
                {m.t}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ManagementScene() {
  const bars = [38, 52, 47, 65, 58, 72, 68];
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-3">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
        <span>Operational overview</span>
        <span className="text-primary/85">+18% clarity</span>
      </div>
      <div className="mt-3 flex items-end gap-1.5 h-16">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-gradient-to-t from-primary/15 to-primary/40"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-muted-foreground/60">
        <span>Mon</span>
        <span>Sun</span>
      </div>
    </div>
  );
}

const scenes: Scene[] = [
  {
    title: "Reception",
    subtitle: "Calm front desk, fewer interruptions, organized agenda.",
    Icon: Building2,
    body: <ReceptionScene />,
  },
  {
    title: "Team coordination",
    subtitle: "Synchronized appointments and smoother collaboration.",
    Icon: Users,
    body: <TeamScene />,
  },
  {
    title: "Client experience",
    subtitle: "Fast confirmations and a professional communication flow.",
    Icon: MessageCircle,
    body: <ClientScene />,
  },
  {
    title: "Management visibility",
    subtitle: "Operational overview and less reactive coordination.",
    Icon: LineChart,
    body: <ManagementScene />,
  },
];

const liveStates: { label: string; Icon: LucideIcon }[] = [
  { label: "Confirmed", Icon: CheckCircle2 },
  { label: "Reminder delivered", Icon: Bell },
  { label: "Agenda updated", Icon: CalendarCheck },
  { label: "Client responded", Icon: Inbox },
  { label: "Workflow synchronized", Icon: Activity },
];

export function AfterImplementation() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % liveStates.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="after-implementation"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[60%] h-[55%] bg-primary/[0.035] blur-[220px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            After implementation
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            What Daily Operations Feel Like After LOQORA®
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            Modern operational systems should create clarity, not more
            complexity.
          </p>
        </div>

        {/* Scenes grid */}
        <div className="mt-14 grid md:grid-cols-2 gap-4 md:gap-5">
          {scenes.map(({ title, subtitle, Icon, body }) => (
            <article
              key={title}
              className="group relative glass-card rounded-2xl p-6 md:p-7 border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent transition-colors duration-500 hover:border-white/[0.1]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary">
                    <Icon className="size-4" />
                  </span>
                  <h3 className="mt-4 text-[1.1rem] font-semibold tracking-[-0.01em]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13px] text-muted-foreground leading-[1.6] max-w-md">
                    {subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-primary/80">
                  <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
                  Live
                </span>
              </div>
              <div className="mt-5">{body}</div>
            </article>
          ))}
        </div>

        {/* Live states ticker */}
        <div className="mt-12 rounded-2xl border border-white/[0.06] bg-white/[0.015] px-5 md:px-8 py-5">
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            {liveStates.map(({ label, Icon }, i) => {
              const isActive = i === active;
              return (
                <div
                  key={label}
                  className={`inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.16em] transition-colors duration-500 ${
                    isActive ? "text-foreground/95" : "text-muted-foreground/65"
                  }`}
                >
                  <Icon
                    className={`size-3.5 transition-colors duration-500 ${
                      isActive ? "text-primary" : "text-muted-foreground/50"
                    }`}
                  />
                  {label}
                  {isActive && (
                    <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Closing strip */}
        <div className="mt-8 text-center">
          <p className="text-[13.5px] text-muted-foreground/80 tracking-[0.005em]">
            Operational clarity improves both team experience and client
            experience.
          </p>
        </div>
      </div>
    </section>
  );
}
