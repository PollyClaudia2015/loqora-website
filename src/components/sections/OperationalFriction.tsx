import {
  Clock,
  Repeat2,
  MessagesSquare,
  CalendarX2,
  Layers,
  EyeOff,
  ArrowRight,
  MessageCircle,
  Mail,
  Phone,
  Calendar,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

type Scenario = {
  title: string;
  text: string;
  Icon: LucideIcon;
  visual: React.ReactNode;
};

function DelayVisual() {
  const { t } = useTranslation();
  return (
    <div className="relative h-32 rounded-xl border border-white/[0.06] bg-white/[0.015] overflow-hidden p-4">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-muted-foreground/70">
        <span>{t("opFriction.visuals.delay.received")}</span>
        <span className="tabular-nums">+00:00</span>
      </div>
      <div className="mt-3 h-1 rounded-full bg-white/[0.04] overflow-hidden">
        <div className="h-full w-[78%] bg-gradient-to-r from-primary/40 via-amber-300/40 to-rose-300/40" />
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] tabular-nums text-muted-foreground/70">
        <span>{t("opFriction.visuals.delay.drafted")}</span>
        <span className="text-rose-200/70">+18 min</span>
      </div>
      <div className="absolute bottom-3 right-4 text-[10px] uppercase tracking-[0.18em] text-muted-foreground/50">
        {t("opFriction.visuals.delay.fading")}
      </div>
    </div>
  );
}

function ManualVisual() {
  const { t } = useTranslation();
  const tasks = t("opFriction.visuals.manual.tasks", { returnObjects: true }) as string[];
  const pending = t("opFriction.visuals.manual.pending");
  const repeat = t("opFriction.visuals.manual.repeat");
  return (
    <div className="relative h-32 rounded-xl border border-white/[0.06] bg-white/[0.015] overflow-hidden p-3">
      <div className="space-y-1.5">
        {tasks.map((tk, i) => (
          <div
            key={tk}
            className="flex items-center justify-between rounded-md border border-white/[0.05] bg-white/[0.02] px-2.5 py-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-muted-foreground/40" />
              <span className="text-[10.5px] text-foreground/80">{tk}</span>
            </div>
            <span className="text-[9.5px] uppercase tracking-[0.16em] text-muted-foreground/50">
              {i === 0 ? pending : repeat}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FragmentedVisual() {
  const { t } = useTranslation();
  const channels = [
    { label: t("opFriction.visuals.channels.whatsapp"), Icon: MessageCircle },
    { label: t("opFriction.visuals.channels.email"), Icon: Mail },
    { label: t("opFriction.visuals.channels.call"), Icon: Phone },
    { label: t("opFriction.visuals.channels.calendar"), Icon: Calendar },
  ];
  return (
    <div className="relative h-32 rounded-xl border border-white/[0.05] bg-white/[0.01] overflow-hidden px-4 py-4">
      <svg
        viewBox="0 0 320 60"
        preserveAspectRatio="none"
        className="absolute inset-x-4 top-1/2 -translate-y-1/2 h-10 w-[calc(100%-2rem)] pointer-events-none"
        aria-hidden
      >
        <line
          x1="0" y1="30" x2="320" y2="30"
          stroke="hsl(var(--foreground) / 0.08)"
          strokeWidth="1"
          strokeDasharray="2 6"
        />
      </svg>

      <div className="relative grid grid-cols-4 gap-x-3 h-full items-center">
        {channels.map(({ label, Icon }) => (
          <div key={label} className="flex flex-col items-center justify-center gap-2.5 min-w-0">
            <span className="inline-flex size-9 items-center justify-center rounded-full border border-white/[0.07] bg-background/70 backdrop-blur-sm text-primary/80">
              <Icon className="size-[15px]" strokeWidth={1.5} />
            </span>
            <span className="block w-full text-center text-[7.5px] uppercase tracking-[0.08em] text-muted-foreground/45 font-light leading-none truncate">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MissedVisual() {
  const { t } = useTranslation();
  return (
    <div className="relative h-32 rounded-xl border border-white/[0.06] bg-white/[0.015] overflow-hidden p-3">
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 21 }).map((_, i) => {
          const missed = [4, 11, 18].includes(i);
          return (
            <div
              key={i}
              className={`h-5 rounded-[3px] border ${
                missed
                  ? "bg-rose-300/10 border-rose-300/20"
                  : "bg-white/[0.02] border-white/[0.05]"
              }`}
            />
          );
        })}
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-muted-foreground/60">
        <span>{t("opFriction.visuals.missed.incoming")}</span>
        <span className="text-rose-200/70">{t("opFriction.visuals.missed.unanswered")}</span>
      </div>
    </div>
  );
}

function ConfusionVisual() {
  const { t } = useTranslation();
  const overlap = t("opFriction.visuals.confusion.overlap");
  const ok = t("opFriction.visuals.confusion.ok");
  return (
    <div className="relative h-32 rounded-xl border border-white/[0.06] bg-white/[0.015] overflow-hidden p-3">
      <div className="space-y-1.5">
        {[
          { who: "Anna", slot: "10:00", clash: true },
          { who: "Marc", slot: "10:00", clash: true },
          { who: "Júlia", slot: "11:30", clash: false },
        ].map((r) => (
          <div
            key={r.who}
            className={`flex items-center justify-between rounded-md border px-2.5 py-1.5 ${
              r.clash
                ? "border-amber-300/20 bg-amber-300/[0.04]"
                : "border-white/[0.05] bg-white/[0.02]"
            }`}
          >
            <span className="text-[10.5px] text-foreground/80">
              {r.who} · {r.slot}
            </span>
            <span
              className={`text-[9.5px] uppercase tracking-[0.16em] ${
                r.clash ? "text-amber-200/80" : "text-muted-foreground/60"
              }`}
            >
              {r.clash ? overlap : ok}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VisibilityVisual() {
  const systems = [
    { label: "WhatsApp", Icon: MessageCircle, x: 14, y: 60 },
    { label: "Email", Icon: Mail, x: 28, y: 20 },
    { label: "Calendar", Icon: Calendar, x: 80, y: 16 },
    { label: "Call", Icon: Phone, x: 88, y: 64 },
    { label: "CRM", Icon: Users, x: 54, y: 84 },
  ];

  const fragments = [
    { x1: 18, y1: 58, x2: 36, y2: 42 },
    { x1: 32, y1: 26, x2: 44, y2: 44 },
    { x1: 76, y1: 22, x2: 62, y2: 40 },
    { x1: 84, y1: 62, x2: 66, y2: 54 },
    { x1: 54, y1: 78, x2: 54, y2: 62 },
  ];

  return (
    <div className="relative h-56 rounded-xl border border-white/[0.06] overflow-hidden bg-[radial-gradient(120%_90%_at_30%_20%,hsl(var(--primary)/0.05),transparent_55%),linear-gradient(180deg,hsl(230_40%_8%/0.9),hsl(235_45%_5%/0.95))]">
      <div className="absolute -top-10 -left-10 size-40 rounded-full bg-primary/[0.05] blur-3xl" aria-hidden />
      <div className="absolute bottom-0 right-0 size-44 rounded-full bg-indigo-500/[0.05] blur-3xl" aria-hidden />

      <svg className="absolute inset-0 h-full w-full opacity-[0.05] text-muted-foreground" aria-hidden>
        <defs>
          <pattern id="vg" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M22 0H0V22" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#vg)" />
      </svg>

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full pointer-events-none"
        aria-hidden
      >
        {fragments.map((f, i) => (
          <g key={i}>
            <line
              x1={f.x1} y1={f.y1} x2={f.x2} y2={f.y2}
              stroke="hsl(var(--muted-foreground) / 0.3)"
              strokeWidth="0.5"
              strokeDasharray="1.6 2.4"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx={f.x2} cy={f.y2} r="0.7" fill="hsl(var(--muted-foreground) / 0.45)" />
          </g>
        ))}
        {[{ cx: 40, cy: 52 }, { cx: 68, cy: 46 }].map((p, i) => (
          <g
            key={`x-${i}`}
            stroke="hsl(var(--muted-foreground) / 0.42)"
            strokeWidth="0.7"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          >
            <line x1={p.cx - 1.6} y1={p.cy - 1.6} x2={p.cx + 1.6} y2={p.cy + 1.6} />
            <line x1={p.cx - 1.6} y1={p.cy + 1.6} x2={p.cx + 1.6} y2={p.cy - 1.6} />
          </g>
        ))}
      </svg>

      <div
        className="absolute z-10"
        style={{ left: "49%", top: "50%", transform: "translate(-50%, -50%)" }}
      >
        <span className="inline-flex size-9 items-center justify-center rounded-full border border-dashed border-muted-foreground/25 bg-background/25 text-muted-foreground/40 backdrop-blur-sm">
          <EyeOff className="size-[14px]" strokeWidth={1.25} />
        </span>
      </div>

      {systems.map(({ label, Icon, x, y }) => (
        <div
          key={label}
          className="absolute z-20"
          style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
        >
          <span
            className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-background/70 text-primary/85 shadow-[0_0_14px_hsl(var(--primary)/0.07)] backdrop-blur-sm"
            title={label}
          >
            <Icon className="size-[15px]" strokeWidth={1.5} />
          </span>
        </div>
      ))}
    </div>
  );
}

const ICONS: LucideIcon[] = [Clock, Repeat2, MessagesSquare, CalendarX2, Layers, EyeOff];
const VISUALS = [
  <DelayVisual />,
  <ManualVisual />,
  <FragmentedVisual />,
  <MissedVisual />,
  <ConfusionVisual />,
  <VisibilityVisual />,
];

export function OperationalFriction() {
  const { t } = useTranslation();
  const raw = t("opFriction.scenarios", { returnObjects: true }) as { title: string; text: string }[];
  const scenarios: Scenario[] = raw.map((s, i) => ({
    title: s.title,
    text: s.text,
    Icon: ICONS[i] ?? Clock,
    visual: VISUALS[i],
  }));

  return (
    <section
      id="operational-friction"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/4 right-1/3 w-[40%] h-[40%] bg-primary/[0.025] blur-[200px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("opFriction.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("opFriction.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("opFriction.subtitle")}
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {scenarios.map(({ title, text, Icon, visual }) => (
            <article
              key={title}
              className="group relative glass-card rounded-2xl p-6 border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent transition-colors duration-500 hover:border-white/[0.1]"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary">
                <Icon className="size-4" />
              </span>
              <h3 className="mt-4 text-[1.02rem] font-semibold tracking-[-0.01em] leading-snug">
                {title}
              </h3>
              <p className="mt-2 text-[13px] text-muted-foreground leading-[1.6]">
                {text}
              </p>
              <div className="mt-5">{visual}</div>
            </article>
          ))}
        </div>

        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.03] to-transparent px-8 md:px-12 py-10 md:py-12 overflow-hidden">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            aria-hidden
          />
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" />
                <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/80">
                  {t("opFriction.transitionEyebrow")}
                </span>
              </div>
              <p className="mt-4 text-[18px] md:text-[20px] leading-[1.5] tracking-[-0.012em] text-foreground/90">
                {t("opFriction.transitionText")}
              </p>
            </div>
            <div className="hidden md:flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-primary/85">
              <span className="h-px w-10 bg-primary/40" />
              {t("opFriction.transitionLabel")}
              <ArrowRight className="size-3.5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
