import { useTranslation } from "react-i18next";
import {
  Users,
  HeartHandshake,
  LayoutGrid,
  Workflow,
  CheckCircle2,
  MessageCircle,
  Bell,
  CalendarCheck,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Principle = { key: string; Icon: LucideIcon };

const principles: Principle[] = [
  { key: "less", Icon: Workflow },
  { key: "focus", Icon: HeartHandshake },
  { key: "clarity", Icon: LayoutGrid },
  { key: "continuity", Icon: Users },
];

const teamMembers = [
  { key: "m1", initials: "AR", tone: "from-primary/30 to-primary/10" },
  { key: "m2", initials: "MC", tone: "from-sky-400/30 to-sky-400/10" },
  { key: "m3", initials: "JL", tone: "from-emerald-400/25 to-emerald-400/5" },
  { key: "m4", initials: "SP", tone: "from-violet-400/25 to-violet-400/5" },
];

const backgroundOps = [
  { Icon: CalendarCheck, key: "op1" },
  { Icon: MessageCircle, key: "op2" },
  { Icon: Bell, key: "op3" },
  { Icon: CheckCircle2, key: "op4" },
];

export function Teams() {
  const { t } = useTranslation();

  return (
    <section
      id="teams"
      className="relative py-16 md:py-24 section-divider overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-10 right-1/4 w-[55%] h-[55%] bg-primary/[0.035] blur-[180px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {t("teams.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            {t("teams.title")}
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65] max-w-2xl">
            {t("teams.subtitle")}
          </p>
        </div>

        {/* Premium human operations visual */}
        <div className="mt-14 grid lg:grid-cols-[1.45fr_1fr] gap-5">
          {/* LEFT — Team operational view */}
          <div className="glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden">
            {/* Header bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.05]">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex size-7 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-primary">
                  <Users className="size-3.5" />
                </span>
                <div>
                  <div className="text-[12.5px] font-medium tracking-[-0.005em]">
                    {t("teams.panel.title")}
                  </div>
                  <div className="text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground/70">
                    {t("teams.panel.subtitle")}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/70">
                <span className="size-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
                {t("teams.panel.status")}
              </div>
            </div>

            {/* Team rows */}
            <div className="divide-y divide-white/[0.04]">
              {teamMembers.map((m) => (
                <div
                  key={m.key}
                  className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-4 transition-colors hover:bg-white/[0.015]"
                >
                  <div
                    className={`relative inline-flex size-9 items-center justify-center rounded-full bg-gradient-to-br ${m.tone} border border-white/10 text-[11px] font-medium tracking-wide`}
                  >
                    {m.initials}
                    <span className="absolute -bottom-0.5 -right-0.5 size-2 rounded-full bg-emerald-400/90 ring-2 ring-background" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-medium tracking-[-0.005em] truncate">
                      {t(`teams.members.${m.key}.name`)}
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-muted-foreground/85 truncate">
                      {t(`teams.members.${m.key}.activity`)}
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground/65 whitespace-nowrap">
                    {t(`teams.members.${m.key}.tag`)}
                  </span>
                </div>
              ))}
            </div>

            {/* Footer band */}
            <div className="flex items-center justify-between px-6 py-3.5 border-t border-white/[0.05] bg-white/[0.01]">
              <span className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/70">
                {t("teams.panel.footer.left")}
              </span>
              <span className="text-[10.5px] uppercase tracking-[0.18em] text-primary/85">
                {t("teams.panel.footer.right")}
              </span>
            </div>
          </div>

          {/* RIGHT — Background ops handled by LOQORA® */}
          <div className="glass-card rounded-3xl border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-white/[0.05]">
              <div className="flex items-center gap-2">
                <Sparkles className="size-3.5 text-primary" />
                <span className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/85">
                  {t("teams.side.eyebrow")}
                </span>
              </div>
              <div className="mt-1.5 text-[13.5px] font-medium tracking-[-0.005em]">
                {t("teams.side.title")}
              </div>
            </div>

            <div className="flex-1 px-6 py-5 space-y-3">
              {backgroundOps.map(({ Icon, key }) => (
                <div
                  key={key}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.015] px-3.5 py-3"
                >
                  <span className="inline-flex size-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary/90">
                    <Icon className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[12.5px] font-medium tracking-[-0.005em] truncate">
                      {t(`teams.side.ops.${key}.label`)}
                    </div>
                    <div className="text-[11px] text-muted-foreground/80 truncate">
                      {t(`teams.side.ops.${key}.detail`)}
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-emerald-400/85 whitespace-nowrap">
                    {t("teams.side.handled")}
                  </span>
                </div>
              ))}
            </div>

            <div className="px-6 py-3.5 border-t border-white/[0.05] bg-white/[0.01] text-center">
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
                {t("teams.side.caption")}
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
                {t(`teams.principles.${key}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-[1.6]">
                {t(`teams.principles.${key}.description`)}
              </p>
            </article>
          ))}
        </div>

        {/* Human workflow microblock */}
        <div className="mt-14 relative rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent px-8 md:px-14 py-12 md:py-14">
          <div
            className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            aria-hidden
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/80">
                {t("teams.micro.eyebrow")}
              </span>
            </div>
            <p className="mt-5 text-[20px] md:text-[24px] leading-[1.45] tracking-[-0.012em] text-foreground/90">
              {t("teams.micro.line1")}
            </p>
            <p className="mt-3 text-[16px] md:text-[17px] leading-[1.55] text-muted-foreground">
              {t("teams.micro.line2")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
