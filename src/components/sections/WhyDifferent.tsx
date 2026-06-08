import { useTranslation } from "react-i18next";
import {
  Workflow,
  Layers,
  MessageCircle,
  Infinity as InfinityIcon,
  Check,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type Principle = {
  key: "operations" | "clarity" | "human" | "longterm";
  Icon: LucideIcon;
  Visual: () => ReactNode;
};

function VisualOperations() {
  return (
    <div className="absolute inset-0 p-4 flex flex-col justify-end gap-1.5">
      {[
        { t: "09:30", s: "confirmed" },
        { t: "11:00", s: "pending" },
        { t: "13:15", s: "synced" },
      ].map((r) => (
        <div
          key={r.t}
          className="flex items-center gap-2 rounded-md border border-white/[0.05] bg-white/[0.02] px-2.5 py-1.5"
        >
          <span className="text-[10px] tabular-nums text-muted-foreground/80">
            {r.t}
          </span>
          <span className="h-px flex-1 bg-white/[0.06]" />
          <span
            className={`text-[9.5px] uppercase tracking-[0.1em] ${
              r.s === "confirmed"
                ? "text-primary/80"
                : r.s === "synced"
                ? "text-foreground/60"
                : "text-muted-foreground/60"
            }`}
          >
            {r.s}
          </span>
        </div>
      ))}
    </div>
  );
}

function VisualClarity() {
  return (
    <div className="absolute inset-0 p-4 flex flex-col justify-center gap-2">
      <div className="h-2 rounded-full bg-white/[0.04]">
        <div className="h-full w-[78%] rounded-full bg-primary/40" />
      </div>
      <div className="h-2 rounded-full bg-white/[0.04]">
        <div className="h-full w-[56%] rounded-full bg-primary/25" />
      </div>
      <div className="h-2 rounded-full bg-white/[0.04]">
        <div className="h-full w-[92%] rounded-full bg-primary/55" />
      </div>
      <div className="mt-2 flex items-center justify-between text-[9.5px] uppercase tracking-[0.12em] text-muted-foreground/60">
        <span>Operational load</span>
        <span className="text-primary/70">−42%</span>
      </div>
    </div>
  );
}

function VisualHuman() {
  return (
    <div className="absolute inset-0 p-4 flex flex-col justify-end gap-1.5">
      <div className="self-start max-w-[80%] rounded-xl rounded-bl-sm bg-white/[0.04] px-2.5 py-1.5 text-[10.5px] text-foreground/80">
        Confirming your appointment for Thursday 11:00.
      </div>
      <div className="self-end max-w-[60%] rounded-xl rounded-br-sm bg-primary/15 px-2.5 py-1.5 text-[10.5px] text-foreground">
        Confirmed ✓
      </div>
    </div>
  );
}

function VisualLongterm() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative size-24">
        <div className="absolute inset-0 rounded-full border border-white/[0.06]" />
        <div className="absolute inset-2 rounded-full border border-white/10" />
        <div className="absolute inset-4 rounded-full border border-primary/25" />
        <div className="absolute inset-0 flex items-center justify-center">
          <InfinityIcon className="size-5 text-primary/80" />
        </div>
      </div>
    </div>
  );
}

const principles: Principle[] = [
  { key: "operations", Icon: Workflow, Visual: VisualOperations },
  { key: "clarity", Icon: Layers, Visual: VisualClarity },
  { key: "human", Icon: MessageCircle, Visual: VisualHuman },
  { key: "longterm", Icon: InfinityIcon, Visual: VisualLongterm },
];

export function WhyDifferent() {
  const { t } = useTranslation();

  return (
    <section
      id="why-different"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55%] h-[45%] bg-primary/[0.03] blur-[140px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("why.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("why.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("why.subtitle")}
          </p>
        </div>

        {/* Principles grid */}
        <div className="mt-14 grid md:grid-cols-2 gap-5">
          {principles.map(({ key, Icon, Visual }) => (
            <article
              key={key}
              className="group relative glass-card rounded-2xl p-7 md:p-8 border-white/[0.06] bg-white/[0.015] transition-colors duration-500 hover:border-white/[0.1] hover:bg-white/[0.025]"
            >
              {/* Visual fragment */}
              <div className="relative h-32 rounded-xl border border-white/[0.05] bg-gradient-to-b from-white/[0.018] to-transparent overflow-hidden">
                <Visual />
              </div>

              {/* Heading row */}
              <div className="mt-6 flex items-start gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary">
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/70">
                    {t(`why.principles.${key}.eyebrow`)}
                  </div>
                  <h3 className="mt-1 text-[1.15rem] font-semibold tracking-[-0.01em]">
                    {t(`why.principles.${key}.title`)}
                  </h3>
                </div>
              </div>

              <p className="mt-3.5 text-[14px] text-muted-foreground leading-[1.65]">
                {t(`why.principles.${key}.description`)}
              </p>
            </article>
          ))}
        </div>

        {/* "Less noise, more flow" microblock */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent px-8 md:px-12 py-10 md:py-12">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-10 items-center">
            <div className="inline-flex items-center gap-2 self-start">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground/80">
                {t("why.micro.eyebrow")}
              </span>
            </div>
            <p className="text-[18px] md:text-[20px] leading-[1.55] tracking-[-0.005em] text-foreground/90 max-w-3xl">
              {t("why.micro.statement")}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 pl-0 md:pl-[148px] text-[12px] text-muted-foreground">
            {(["a", "b", "c"] as const).map((k) => (
              <span key={k} className="inline-flex items-center gap-1.5">
                <Check className="size-3 text-primary/70" />
                {t(`why.micro.tags.${k}`)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
