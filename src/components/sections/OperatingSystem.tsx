import { useTranslation } from "react-i18next";
import {
  Calendar,
  Bell,
  CheckCircle2,
  MessageCircle,
  Users,
  Clock,
  RefreshCw,
  Eye,
  Layers,
  Workflow,
  Infinity as InfinityIcon,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Node = { key: string; Icon: LucideIcon; pos: string };

// Orbit nodes positioned around the central hub (absolute, % from container)
const nodes: Node[] = [
  { key: "appointments", Icon: Calendar, pos: "top-[6%] left-1/2 -translate-x-1/2" },
  { key: "reminders", Icon: Bell, pos: "top-[18%] right-[10%]" },
  { key: "confirmations", Icon: CheckCircle2, pos: "top-1/2 -translate-y-1/2 right-[4%]" },
  { key: "whatsapp", Icon: MessageCircle, pos: "bottom-[18%] right-[10%]" },
  { key: "crm", Icon: RefreshCw, pos: "bottom-[6%] left-1/2 -translate-x-1/2" },
  { key: "scheduling", Icon: Clock, pos: "bottom-[18%] left-[10%]" },
  { key: "visibility", Icon: Eye, pos: "top-1/2 -translate-y-1/2 left-[4%]" },
  { key: "team", Icon: Users, pos: "top-[18%] left-[10%]" },
];

const principles = [
  { key: "connected", Icon: Workflow },
  { key: "fragmentation", Icon: Layers },
  { key: "visibility", Icon: Eye },
  { key: "continuity", Icon: InfinityIcon },
];

export function OperatingSystem() {
  const { t } = useTranslation();

  return (
    <section
      id="operating-system"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[55%] bg-primary/[0.035] blur-[160px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("os.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("os.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("os.subtitle")}
          </p>
        </div>

        {/* Central operational ecosystem visual */}
        <div className="mt-14 relative mx-auto max-w-3xl">
          <div className="relative aspect-square w-full">
            {/* Concentric guide rings */}
            <div className="absolute inset-[6%] rounded-full border border-white/[0.04]" />
            <div className="absolute inset-[18%] rounded-full border border-white/[0.05]" />
            <div className="absolute inset-[32%] rounded-full border border-primary/15" />

            {/* Subtle ambient ring glow */}
            <div className="absolute inset-[32%] rounded-full bg-primary/[0.04] blur-2xl" />

            {/* Connecting lines from center */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
              fill="none"
              aria-hidden
            >
              <defs>
                <radialGradient id="lineFade" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="hsl(var(--primary) / 0.35)" />
                  <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
                </radialGradient>
              </defs>
              {[
                [50, 50, 50, 8],
                [50, 50, 86, 22],
                [50, 50, 95, 50],
                [50, 50, 86, 78],
                [50, 50, 50, 92],
                [50, 50, 14, 78],
                [50, 50, 5, 50],
                [50, 50, 14, 22],
              ].map(([x1, y1, x2, y2], i) => (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="url(#lineFade)"
                  strokeWidth="0.3"
                />
              ))}
            </svg>

            {/* Center hub */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="absolute -inset-4 rounded-full bg-primary/15 blur-xl" />
                <div className="relative flex items-center justify-center size-24 md:size-28 rounded-2xl border border-primary/25 bg-gradient-to-b from-primary/15 to-background/80 backdrop-blur-xl">
                  <div className="text-center">
                    <div className="text-[10px] uppercase tracking-[0.22em] text-primary/80">
                      {t("os.hub.label")}
                    </div>
                    <div className="mt-1 text-[15px] font-semibold tracking-[-0.01em]">
                      LOQORA®
                    </div>
                    <div className="mt-1 inline-flex items-center gap-1 text-[9.5px] text-muted-foreground/80">
                      <span className="size-1 rounded-full bg-primary animate-pulse" />
                      {t("os.hub.status")}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Orbit nodes */}
            {nodes.map(({ key, Icon, pos }) => (
              <div key={key} className={`absolute ${pos}`}>
                <div className="flex flex-col items-center gap-1.5">
                  <div className="inline-flex size-10 md:size-11 items-center justify-center rounded-xl border border-white/10 bg-background/80 backdrop-blur-md text-primary/90 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)]">
                    <Icon className="size-[18px]" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground/80 whitespace-nowrap">
                    {t(`os.nodes.${key}`)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Principles grid */}
        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {principles.map(({ key, Icon }) => (
            <div
              key={key}
              className="glass-card rounded-2xl p-6 border-white/[0.06] bg-white/[0.015]"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary">
                <Icon className="size-4" />
              </span>
              <h3 className="mt-4 text-[1.05rem] font-semibold tracking-[-0.01em]">
                {t(`os.principles.${key}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
                {t(`os.principles.${key}.description`)}
              </p>
            </div>
          ))}
        </div>

        {/* Premium micro statement */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent px-8 md:px-12 py-10">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="flex items-start gap-4 md:gap-6">
            <span className="mt-2 h-10 w-px bg-gradient-to-b from-primary/60 to-transparent shrink-0" />
            <p className="text-[18px] md:text-[20px] leading-[1.55] tracking-[-0.005em] text-foreground/90 max-w-3xl">
              {t("os.micro")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
