import {
  Stethoscope,
  MessageCircle,
  Check,
  Clock,
  Calendar,
  Bell,
  TrendingDown,
  Activity,
  Users,
  ShieldCheck,
  ArrowRight,
  Star,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const BENEFIT_ICONS = [TrendingDown, Activity, Calendar, Users, ShieldCheck];

export function Clinicas() {
  const { t } = useTranslation();
  const beforeItems = t("clinics.before.items", { returnObjects: true }) as string[];
  const afterItems = t("clinics.after.items", { returnObjects: true }) as string[];
  const benefitLabels = t("clinics.impact.items", { returnObjects: true }) as string[];
  const benefits = benefitLabels.map((label, i) => ({ icon: BENEFIT_ICONS[i] ?? Activity, label }));
  const rows = t("clinics.dash.rows", { returnObjects: true }) as {
    name: string; initials: string; time: string; detail: string; status: string; ok: boolean;
  }[];
  const metricItems = t("clinics.metrics.items", { returnObjects: true }) as { v: string; l: string }[];
  const experienceItems = t("clinics.experience.items", { returnObjects: true }) as string[];

  return (
    <section
      id="clinicas"
      className="pt-0 pb-16 md:pb-20 relative scroll-mt-4"
      aria-labelledby="clinicas-title"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(80% 50% at 50% 0%, rgba(30,50,110,0.18), transparent 60%), radial-gradient(60% 40% at 50% 100%, rgba(20,40,80,0.12), transparent 60%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.06] px-3 py-1">
            <span className="size-1.5 rounded-full bg-primary/80" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary/90">
              {t("clinics.eyebrow")}
            </span>
          </div>

          <h2
            id="clinicas-title"
            className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]"
          >
            {t("clinics.titlePre")}{" "}
            <span className="text-foreground/70">{t("clinics.titlePost")}</span>
          </h2>

          <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {t("clinics.subtitle")}
          </p>
        </div>

        {/* Operational UI */}
        <div className="mt-6 grid lg:grid-cols-3 gap-5">
          {/* Appointments dashboard */}
          <article className="glass-card rounded-2xl p-5 lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="size-8 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center">
                  <Stethoscope className="size-4 text-primary" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {t("clinics.dash.label")}
                  </div>
                  <div className="text-sm font-semibold">
                    {t("clinics.dash.title")}
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border bg-primary/15 text-primary border-primary/30">
                <Bell className="size-2.5" />
                {t("clinics.dash.auto")}
              </span>
            </div>

            <div className="space-y-2">
              {rows.map((row) => (
                <div
                  key={row.name}
                  className="flex items-center gap-3 rounded-lg bg-white/[0.03] border border-white/5 px-3 py-2.5"
                >
                  <div className="size-7 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-primary">
                      {row.initials}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12.5px] font-semibold truncate">
                      {row.name}
                    </div>
                    <div className="text-[10.5px] text-muted-foreground truncate">
                      {row.time} · {row.detail}
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${
                      row.ok
                        ? "bg-primary/15 text-primary border-primary/30"
                        : "bg-white/5 text-foreground/75 border-white/10"
                    }`}
                  >
                    {row.ok ? (
                      <Check className="size-2.5" />
                    ) : (
                      <Clock className="size-2.5" />
                    )}
                    {row.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 text-[11px] text-muted-foreground">
              <MessageCircle className="size-3 text-primary" />
              <span>{t("clinics.dash.footer")}</span>
            </div>
          </article>

          {/* WhatsApp + metrics column */}
          <div className="flex flex-col gap-5">
            {/* WhatsApp reminder */}
            <article className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {t("clinics.wa.label")}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-primary/15 text-primary border-primary/30">
                  <Check className="size-2.5" />
                  {t("clinics.wa.delivered")}
                </span>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3 space-y-2">
                <div className="text-[11.5px] leading-relaxed text-foreground/85">
                  {t("clinics.wa.messagePre")}
                  <span className="text-primary font-semibold">09:30</span>
                  {t("clinics.wa.messagePost")}
                </div>
                <div className="flex gap-2 pt-1">
                  <span className="text-[10px] font-semibold px-2 py-1 rounded-md bg-primary/15 text-primary border border-primary/30">
                    {t("clinics.wa.confirm")}
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-1 rounded-md bg-white/5 text-foreground/75 border border-white/10">
                    {t("clinics.wa.reschedule")}
                  </span>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-[10.5px] text-muted-foreground">
                <span>{t("clinics.wa.responseTime")}</span>
                <span className="text-primary font-semibold">{t("clinics.wa.confirmationRate")}</span>
              </div>
            </article>

            {/* Operational metrics */}
            <article className="glass-card rounded-2xl p-5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                {t("clinics.metrics.label")}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {metricItems.map((m) => (
                  <div
                    key={m.l}
                    className="rounded-lg border border-white/10 bg-white/[0.02] p-3"
                  >
                    <div className="text-lg font-semibold tracking-tight text-foreground">
                      {m.v}
                    </div>
                    <div className="text-[10.5px] text-muted-foreground mt-0.5">
                      {m.l}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>

        {/* Before / After */}
        <div className="mt-16 grid md:grid-cols-2 gap-5">
          <article className="rounded-2xl border border-white/10 bg-white/[0.015] p-6">
            <div className="flex items-center justify-between mb-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                {t("clinics.before.label")}
              </span>
              <span className="text-[10px] text-muted-foreground/70">
                {t("clinics.before.note")}
              </span>
            </div>
            <ul className="space-y-3">
              {beforeItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-foreground/70"
                >
                  <span className="size-1.5 rounded-full bg-foreground/30" />
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-primary/25 bg-primary/[0.04] p-6 relative overflow-hidden">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 opacity-60"
              style={{
                background:
                  "radial-gradient(60% 80% at 100% 0%, rgba(167,223,90,0.08), transparent 60%)",
              }}
            />
            <div className="flex items-center justify-between mb-5">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                <ArrowRight className="size-3" />
                {t("clinics.after.label")}
              </span>
              <span className="text-[10px] text-primary/70">
                {t("clinics.after.note")}
              </span>
            </div>
            <ul className="space-y-3">
              {afterItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-foreground"
                >
                  <Check className="size-3.5 text-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Operational benefits */}
        <div className="mt-14">
          <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-xs text-primary font-semibold uppercase [letter-spacing:0.12em] mb-5">
            <span
              className="size-1.5 rounded-full bg-[#B8FF6A] shadow-[0_0_6px_rgba(184,255,106,0.55)]"
              aria-hidden
            />
            {t("clinics.impact.eyebrow")}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {benefits.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-4 flex items-center gap-3"
              >
                <div className="size-8 rounded-lg bg-primary/12 border border-primary/25 flex items-center justify-center shrink-0">
                  <Icon className="size-4 text-primary" />
                </div>
                <span className="text-[12.5px] font-medium text-foreground/85 leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Experience & Insights */}
        <div className="mt-14 grid lg:grid-cols-3 gap-5 items-start">
          <div className="lg:col-span-2">
            <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-xs text-primary font-semibold uppercase [letter-spacing:0.12em] mb-3">
              <span
                className="size-1.5 rounded-full bg-[#B8FF6A] shadow-[0_0_6px_rgba(184,255,106,0.55)]"
                aria-hidden
              />
              {t("clinics.experience.eyebrow")}
            </div>
            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
              {t("clinics.experience.titlePre")}{" "}
              <span className="text-foreground/70">
                {t("clinics.experience.titlePost")}
              </span>
            </h3>
            <ul className="mt-5 grid sm:grid-cols-2 gap-2.5">
              {experienceItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[13px] text-foreground/80"
                >
                  <Check className="size-3.5 text-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <article className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {t("clinics.feedback.label")}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-primary/15 text-primary border-primary/30">
                <Check className="size-2.5" />
                {t("clinics.feedback.sent")}
              </span>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/5 p-4">
              <div className="flex items-center gap-1 mb-3">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-4 text-primary fill-primary" />
                ))}
              </div>
              <div className="text-[12.5px] font-medium text-foreground/90">
                {t("clinics.feedback.question")}
              </div>
              <div className="mt-3 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] text-muted-foreground">
                {t("clinics.feedback.placeholder")}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[10.5px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MessageCircle className="size-3 text-primary" />
                {t("clinics.feedback.channel")}
              </span>
              <span className="text-primary font-semibold">{t("clinics.feedback.rate")}</span>
            </div>
          </article>
        </div>

        {/* Primary CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] transition-all duration-300 hover:translate-y-[-1px] hover:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7)]"
          >
            {t("clinics.cta.button")}
            <ArrowRight className="size-4" />
          </a>
          <span className="text-[12px] text-muted-foreground">
            {t("clinics.cta.note")}
          </span>
        </div>
      </div>
    </section>
  );
}
