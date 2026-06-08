import { useTranslation } from "react-i18next";
import { SectionHeader } from "./Problem";
import {
  MessageCircle,
  Check,
  Clock,
  Calendar,
  Users,
  Bell,
  Home,
  Stethoscope,
  UtensilsCrossed,
  KeyRound,
} from "lucide-react";

export function Flows() {
  const { t } = useTranslation();
  const clinicsTags = t("flows.cards.clinics.tags", { returnObjects: true }) as string[];
  const hospitalityTags = t("flows.cards.hospitality.tags", { returnObjects: true }) as string[];
  const realEstateTags = t("flows.cards.realEstate.tags", { returnObjects: true }) as string[];

  return (
    <section id="flows" className="py-16 md:py-24 relative">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow={t("flows.eyebrow")}
          title={t("flows.title")}
          subtitle={t("flows.subtitle")}
        />

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {/* Card 1 — Clinics & Healthcare */}
          <article
            className="glass-card rounded-2xl p-6 group hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 flex flex-col"
            style={{ animationDelay: "0ms" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
                <Stethoscope className="size-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg tracking-tight">{t("flows.cards.clinics.title")}</h3>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {clinicsTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-foreground/80"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              {t("flows.cards.clinics.desc")}
            </p>

            {/* Clinic dashboard preview */}
            <div className="mt-auto rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Today · Patients</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-primary/15 text-primary border-primary/30">
                  <Bell className="size-2.5" />
                  Auto
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 rounded-lg bg-white/[0.03] border border-white/5 px-3 py-2">
                  <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <span className="text-[9px] font-bold text-primary">LM</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11.5px] font-semibold truncate">Laura Martínez</div>
                    <div className="text-[10px] text-muted-foreground">09:30 · General checkup</div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border bg-primary/15 text-primary border-primary/30">
                    <Check className="size-2.5" />
                    OK
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-white/[0.03] border border-white/5 px-3 py-2">
                  <div className="size-6 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <span className="text-[9px] font-bold text-foreground/70">JR</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11.5px] font-semibold truncate">Juan Rodríguez</div>
                    <div className="text-[10px] text-muted-foreground">11:00 · Reminder sent</div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border bg-white/5 text-foreground/80 border-white/10">
                    <Clock className="size-2.5" />
                    Wait
                  </span>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground">
                <MessageCircle className="size-3 text-primary" />
                <span>WhatsApp reminder · 08:00 daily</span>
              </div>
            </div>
          </article>

          {/* Card 2 — Hospitality & Guest Management */}
          <article
            className="glass-card rounded-2xl p-6 group hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 flex flex-col"
            style={{ animationDelay: "60ms" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
                <UtensilsCrossed className="size-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg tracking-tight">{t("flows.cards.hospitality.title")}</h3>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {hospitalityTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-foreground/80"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              {t("flows.cards.hospitality.desc")}
            </p>

            {/* Hospitality dashboard preview */}
            <div className="mt-auto rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Reservations</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-primary/15 text-primary border-primary/30">
                  <Calendar className="size-2.5" />
                  Sync
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 rounded-lg bg-white/[0.03] border border-white/5 px-3 py-2">
                  <Home className="size-4 text-primary shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[11.5px] font-semibold truncate">Suite 402 · Andersen</div>
                    <div className="text-[10px] text-muted-foreground">Tonight · 2 guests</div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border bg-primary/15 text-primary border-primary/30">
                    <Check className="size-2.5" />
                    Conf
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-white/[0.03] border border-white/5 px-3 py-2">
                  <Home className="size-4 text-foreground/50 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[11.5px] font-semibold truncate">Table 12 · 20:00 · Laurent</div>
                    <div className="text-[10px] text-muted-foreground">Dinner · 4 guests</div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border bg-white/5 text-foreground/80 border-white/10">
                    <Clock className="size-2.5" />
                    Pend
                  </span>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground">
                <Users className="size-3 text-primary" />
                <span>Guest comms · Auto-confirmations on</span>
              </div>
            </div>
          </article>

          {/* Card 3 — Real Estate & Property Visits */}
          <article
            className="glass-card rounded-2xl p-6 group hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 flex flex-col"
            style={{ animationDelay: "120ms" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
                <KeyRound className="size-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg tracking-tight">{t("flows.cards.realEstate.title")}</h3>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {realEstateTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-foreground/80"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              {t("flows.cards.realEstate.desc")}
            </p>

            {/* Real estate dashboard preview */}
            <div className="mt-auto rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Visits today</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-primary/15 text-primary border-primary/30">
                  <Check className="size-2.5" />
                  CRM
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 rounded-lg bg-white/[0.03] border border-white/5 px-3 py-2">
                  <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <span className="text-[9px] font-bold text-primary">AM</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11.5px] font-semibold truncate">Anna Müller · Valuation</div>
                    <div className="text-[10px] text-muted-foreground">16:30 · C/ Mallorca 245</div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border bg-primary/15 text-primary border-primary/30">
                    <Check className="size-2.5" />
                    OK
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-white/[0.03] border border-white/5 px-3 py-2">
                  <div className="size-6 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <span className="text-[9px] font-bold text-foreground/70">PG</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11.5px] font-semibold truncate">Pedro García · Buyer visit</div>
                    <div className="text-[10px] text-muted-foreground">18:00 · C/ Provença 88</div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border bg-white/5 text-foreground/80 border-white/10">
                    <Clock className="size-2.5" />
                    Wait
                  </span>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground">
                <MessageCircle className="size-3 text-primary" />
                <span>WhatsApp confirmed · HubSpot synced</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
