import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  Workflow,
  Monitor,
  Handshake,
  Check,
  Clock,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

const principleIcons = [LayoutDashboard, Workflow, Monitor, Handshake];

export function Trust() {
  const { t } = useTranslation();
  const principles = t("trust.principles", { returnObjects: true }) as {
    title: string;
    desc: string;
  }[];

  return (
    <section id="trust" className="relative py-16 md:py-24 section-divider">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("trust.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("trust.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl mx-auto">
            {t("trust.subtitle")}
          </p>
        </div>

        {/* 4 Principles */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {principles.map((p, i) => {
            const Icon = principleIcons[i];
            return (
              <article
                key={p.title}
                className="glass-card rounded-2xl p-6 flex flex-col hover:border-primary/25 transition-all duration-300 group"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="size-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition">
                  <Icon className="size-[18px] text-primary" />
                </div>
                <h3 className="font-semibold text-[15px] tracking-tight mb-2 leading-snug">
                  {p.title}
                </h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed mb-5">
                  {p.desc}
                </p>
                <div className="mt-auto">
                  <PrincipleVisual index={i} />
                </div>
              </article>
            );
          })}
        </div>

        {/* Microblock */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="glass-card rounded-2xl p-8 md:p-10 border-l-2 border-primary/25 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/[0.02] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-primary mb-4">
                <span className="size-1.5 rounded-full bg-primary" />
                {t("trust.microLabel")}
              </div>
              <p className="text-[17px] md:text-[18px] text-foreground/90 leading-[1.7] font-medium tracking-tight">
                {t("trust.microText")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PrincipleVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            <span>Today</span>
            <span className="inline-flex items-center gap-1 text-primary">
              <Check className="size-2.5" /> Organized
            </span>
          </div>
          {[
            { time: "09:30", name: "Anna M.", ok: true },
            { time: "11:00", name: "Pedro G.", ok: true },
            { time: "14:15", name: "Sophie L.", ok: false },
          ].map((r) => (
            <div
              key={r.time}
              className="flex items-center gap-2 rounded-md bg-white/[0.03] border border-white/5 px-2.5 py-1.5"
            >
              <span className="text-[10px] font-mono text-muted-foreground">{r.time}</span>
              <span className="text-[11px] font-medium flex-1 truncate">{r.name}</span>
              <span
                className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded border ${
                  r.ok
                    ? "bg-primary/15 text-primary border-primary/25"
                    : "bg-white/5 text-foreground/70 border-white/10"
                }`}
              >
                {r.ok ? "OK" : "Wait"}
              </span>
            </div>
          ))}
        </div>
      );
    case 1:
      return (
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
            <span>Workflow</span>
            <span className="text-primary">Smooth</span>
          </div>
          <div className="flex items-center gap-2">
            {["Request", "Process", "Confirm"].map((step, i) => (
              <div key={step} className="flex items-center gap-2 flex-1">
                <div className="flex-1 rounded-md bg-white/[0.04] border border-white/10 px-2 py-1.5 text-center">
                  <span className="text-[10px] font-semibold text-foreground/85">{step}</span>
                </div>
                {i < 2 && (
                  <ArrowRight className="size-3 text-primary/60 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      );
    case 2:
      return (
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            <span>Interface</span>
            <span className="text-primary">Intuitive</span>
          </div>
          <div className="rounded-md bg-white/[0.03] border border-white/5 px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="size-2 rounded-full bg-primary/60" />
              <div className="h-1.5 rounded-full bg-white/10 flex-1" />
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <div className="size-2 rounded-full bg-white/20" />
              <div className="h-1.5 rounded-full bg-white/10 flex-1" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 rounded-md bg-primary/15 border border-primary/25 flex-1 flex items-center justify-center">
              <span className="text-[9px] font-bold text-primary uppercase tracking-wider">Confirm</span>
            </div>
            <div className="h-6 rounded-md bg-white/[0.03] border border-white/10 flex-1 flex items-center justify-center">
              <span className="text-[9px] font-semibold text-foreground/60 uppercase tracking-wider">Cancel</span>
            </div>
          </div>
        </div>
      );
    case 3:
      return (
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">
            <MessageCircle className="size-3 text-primary" />
            <span>WhatsApp</span>
          </div>
          <div className="rounded-lg bg-white/[0.03] border border-white/10 px-2.5 py-1.5">
            <div className="text-[11px] text-foreground/85 leading-snug">
              Your appointment is confirmed.
            </div>
            <div className="text-[9px] text-muted-foreground mt-0.5">Today · 09:30</div>
          </div>
          <div className="rounded-lg bg-primary/10 border border-primary/20 px-2.5 py-1.5 ml-3">
            <div className="text-[11px] text-foreground leading-snug">
              Thank you, see you then.
            </div>
            <div className="text-[9px] text-primary/80 mt-0.5 flex items-center gap-1">
              <Clock className="size-2.5" /> Read
            </div>
          </div>
        </div>
      );
    default:
      return null;
  }
}
