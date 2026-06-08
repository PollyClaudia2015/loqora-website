import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  Link2,
  Eye,
  ShieldCheck,
  Minimize2,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Principle = { key: string; Icon: LucideIcon };

const principles: Principle[] = [
  { key: "structure", Icon: LayoutDashboard },
  { key: "communication", Icon: Link2 },
  { key: "understandable", Icon: Eye },
  { key: "coordination", Icon: ShieldCheck },
];

const gridItems = [
  { key: "appointments", x: 120, y: 90 },
  { key: "communication", x: 360, y: 90 },
  { key: "reminders", x: 120, y: 230 },
  { key: "scheduling", x: 360, y: 230 },
];

export function Simplicity() {
  const { t } = useTranslation();

  return (
    <section
      id="simplicity"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/4 left-0 w-[45%] h-[50%] bg-primary/[0.03] blur-[200px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("simplicity.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("simplicity.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("simplicity.subtitle")}
          </p>
        </div>

        {/* Simplified coordination visual */}
        <div className="mt-14 glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 md:px-8 py-5 border-b border-white/[0.05]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-7 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-primary">
                <Minimize2 className="size-3.5" />
              </span>
              <div>
                <div className="text-[12.5px] font-medium tracking-[-0.005em]">
                  {t("simplicity.view.title")}
                </div>
                <div className="text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground/70">
                  {t("simplicity.view.subtitle")}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-5">
              {(["organized", "coordinated", "clear"] as const).map((k) => (
                <div key={k} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
                  <span className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/80">
                    {t(`simplicity.view.status.${k}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Simplified grid diagram */}
          <div className="relative h-[320px] md:h-[360px]">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 480 360"
              preserveAspectRatio="xMidYMid meet"
              fill="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="simpLineH" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0)" />
                  <stop offset="50%" stopColor="hsl(var(--primary) / 0.35)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
                </linearGradient>
                <linearGradient id="simpLineV" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0)" />
                  <stop offset="50%" stopColor="hsl(var(--primary) / 0.35)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
                </linearGradient>
                <linearGradient id="simpCard" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0.1)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0.02)" />
                </linearGradient>
              </defs>

              {/* Horizontal connecting line */}
              <line
                x1={120}
                y1={160}
                x2={360}
                y2={160}
                stroke="url(#simpLineH)"
                strokeWidth="1.2"
                strokeDasharray="4 6"
              />
              {/* Vertical connecting line */}
              <line
                x1={240}
                y1={90}
                x2={240}
                y2={230}
                stroke="url(#simpLineV)"
                strokeWidth="1.2"
                strokeDasharray="4 6"
              />

              {/* Flowing dots along connections */}
              <circle cx={180} cy={160} r="2.5" fill="hsl(var(--primary) / 0.5)">
                <animate
                  attributeName="opacity"
                  values="0.3;0.9;0.3"
                  dur="2.5s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle cx={300} cy={160} r="2.5" fill="hsl(var(--primary) / 0.5)">
                <animate
                  attributeName="opacity"
                  values="0.3;0.9;0.3"
                  dur="2.5s"
                  begin="0.6s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle cx={240} cy={130} r="2.5" fill="hsl(var(--primary) / 0.5)">
                <animate
                  attributeName="opacity"
                  values="0.3;0.9;0.3"
                  dur="2.5s"
                  begin="1.2s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle cx={240} cy={190} r="2.5" fill="hsl(var(--primary) / 0.5)">
                <animate
                  attributeName="opacity"
                  values="0.3;0.9;0.3"
                  dur="2.5s"
                  begin="1.8s"
                  repeatCount="indefinite"
                />
              </circle>

              {/* Center calm hub */}
              <circle
                cx={240}
                cy={160}
                r={22}
                fill="hsl(var(--background) / 0.5)"
                stroke="hsl(var(--primary) / 0.2)"
                strokeWidth="1"
              />
              <text
                x={240}
                y={155}
                textAnchor="middle"
                fill="hsl(var(--foreground) / 0.85)"
                fontSize="9"
                fontWeight="500"
                fontFamily="var(--font-sans)"
              >
                {t("simplicity.view.hub.label")}
              </text>
              <text
                x={240}
                y={168}
                textAnchor="middle"
                fill="hsl(var(--primary) / 0.8)"
                fontSize="8"
                fontWeight="500"
                letterSpacing="0.8"
                fontFamily="var(--font-sans)"
              >
                {t("simplicity.view.hub.status")}
              </text>

              {/* Grid cards */}
              {gridItems.map((item) => (
                <g key={item.key}>
                  <rect
                    x={item.x - 68}
                    y={item.y - 38}
                    width={136}
                    height={76}
                    rx={12}
                    fill="hsl(var(--background) / 0.4)"
                    stroke="hsl(var(--foreground) / 0.07)"
                    strokeWidth="1"
                  />
                  <rect
                    x={item.x - 68}
                    y={item.y - 38}
                    width={136}
                    height={38}
                    rx={12}
                    fill="url(#simpCard)"
                  />
                  {/* Top accent */}
                  <line
                    x1={item.x - 52}
                    y1={item.y - 26}
                    x2={item.x + 52}
                    y2={item.y - 26}
                    stroke="hsl(var(--primary) / 0.3)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <text
                    x={item.x}
                    y={item.y - 8}
                    textAnchor="middle"
                    fill="hsl(var(--foreground) / 0.85)"
                    fontSize="10.5"
                    fontWeight="500"
                    fontFamily="var(--font-sans)"
                  >
                    {t(`simplicity.view.items.${item.key}.label`)}
                  </text>
                  <text
                    x={item.x}
                    y={item.y + 18}
                    textAnchor="middle"
                    fill="hsl(var(--muted-foreground) / 0.6)"
                    fontSize="9"
                    letterSpacing="0.5"
                    fontFamily="var(--font-sans)"
                  >
                    {t(`simplicity.view.items.${item.key}.note`)}
                  </text>
                </g>
              ))}

              {/* Subtle baseline */}
              <line
                x1={60}
                y1={300}
                x2={420}
                y2={300}
                stroke="hsl(var(--foreground) / 0.04)"
                strokeWidth="1"
                strokeDasharray="3 8"
              />
            </svg>

            {/* Bottom status band */}
            <div className="absolute inset-x-6 md:inset-x-10 bottom-5 flex items-center justify-between">
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground/60">
                {t("simplicity.view.footerLeft")}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] text-primary/85">
                <ArrowRight className="size-3" />
                {t("simplicity.view.footerRight")}
              </span>
            </div>
          </div>
        </div>

        {/* 4 principles */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {principles.map(({ key, Icon }) => (
            <article
              key={key}
              className="group relative glass-card rounded-2xl p-6 border-white/[0.06] bg-white/[0.015] transition-colors duration-500 hover:border-white/[0.1] hover:bg-white/[0.025]"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary">
                <Icon className="size-4" />
              </span>
              <h3 className="mt-4 text-[1.05rem] font-semibold tracking-[-0.01em]">
                {t(`simplicity.principles.${key}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
                {t(`simplicity.principles.${key}.description`)}
              </p>
            </article>
          ))}
        </div>

        {/* Simplicity microblock */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent px-8 md:px-14 py-12 md:py-14">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/80">
                {t("simplicity.micro.eyebrow")}
              </span>
            </div>
            <p className="mt-5 text-[20px] md:text-[24px] leading-[1.45] tracking-[-0.012em] text-foreground/90">
              {t("simplicity.micro.line1")}
            </p>
            <p className="mt-3 text-[16px] md:text-[17px] leading-[1.55] text-muted-foreground">
              {t("simplicity.micro.line2")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
