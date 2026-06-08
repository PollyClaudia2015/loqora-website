import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SectionHeader } from "./Problem";
import { MessageCircle, Phone, MapPin } from "lucide-react";

type Status = "confirmed" | "pending" | "reschedule" | "collaboration";
type Visit = { name: string; meta: string; address: string; secondary?: string; status: Status };

const todayVisits: Visit[] = [
  { name: "Anna Müller", meta: "Today · 16:30 · Seller valuation", address: "C/ Mallorca 245, Eixample, Barcelona", status: "confirmed" },
  { name: "Pedro García", meta: "Today · 18:00 · Buyer visit", address: "C/ Provença 88, Barcelona", status: "pending" },
  { name: "John Smith", meta: "Today · 19:00 · Property viewing", address: "C/ París 112, Sant Antoni, Barcelona", status: "reschedule" },
  { name: "Laura Fernández", meta: "Today · 20:00 · Collaboration visit", address: "Meeting point: Passeig de Gràcia 45, Barcelona", secondary: "Client: Michael Andersen · Partner agency: Costa BCN Realty", status: "collaboration" },
];

const upcomingVisits: Visit[] = [
  { name: "Sophie Laurent", meta: "Tomorrow · 10:30 · Buyer visit", address: "C/ Valencia 310, Barcelona", status: "pending" },
  { name: "Marco Rossi", meta: "Wed · 12:00 · Seller valuation", address: "Av. Diagonal 412, Barcelona", status: "confirmed" },
];

type TabId = "today" | "upcoming" | "confirmed" | "pending" | "reschedule";

export function LiveDemo() {
  const { t } = useTranslation();
  const [active, setActive] = useState<TabId>("today");

  const tabs: { id: TabId; label: string; visits: Visit[] }[] = [
    { id: "today", label: t("demo.tabs.today"), visits: todayVisits },
    { id: "upcoming", label: t("demo.tabs.upcoming"), visits: upcomingVisits },
    { id: "confirmed", label: t("demo.tabs.confirmed"), visits: [...todayVisits, ...upcomingVisits].filter(v => v.status === "confirmed") },
    { id: "pending", label: t("demo.tabs.pending"), visits: [...todayVisits, ...upcomingVisits].filter(v => v.status === "pending") },
    { id: "reschedule", label: t("demo.tabs.reschedule"), visits: todayVisits.filter(v => v.status === "reschedule") },
  ];
  const current = tabs.find(t2 => t2.id === active)!;

  return (
    <section id="demo" className="py-16 md:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeader
          eyebrow={t("demo.eyebrow")}
          title={t("demo.title")}
          subtitle={t("demo.subtitle")}
        />

        <div className="mt-14 glass-card rounded-3xl p-4 md:p-8">
          <div className="flex flex-wrap gap-2 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                  active === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "glass text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {current.visits.length === 0 && (
              <div className="md:col-span-2 text-center py-12 text-muted-foreground">{t("demo.empty")}</div>
            )}
            {current.visits.map((v, i) => (
              <VisitCard key={`${v.name}-${i}`} visit={v} />
            ))}
          </div>

          <div className="mt-6 glass rounded-2xl px-4 py-3 text-sm text-muted-foreground border-primary/20">
            <span className="text-primary font-semibold">{t("demo.connected")}</span> Make · Google Calendar · HubSpot · WhatsApp Cloud API
          </div>
        </div>
      </div>
    </section>
  );
}

function VisitCard({ visit }: { visit: Visit }) {
  const { t } = useTranslation();
  const statusStyles = {
    confirmed: "bg-primary/15 text-primary border-primary/30",
    pending: "bg-white/10 text-white border-white/15",
    reschedule: "bg-warning/15 text-warning border-warning/30",
    collaboration: "bg-accent/15 text-accent border-accent/30",
  } as const;

  return (
    <article className="glass rounded-2xl p-5 hover:border-primary/30 transition">
      <div className="flex justify-between gap-3">
        <div>
          <h3 className="font-semibold">{visit.name}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{visit.meta}</p>
        </div>
        <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border h-fit ${statusStyles[visit.status]}`}>
          {t(`demo.status.${visit.status}`)}
        </span>
      </div>
      <p className="text-sm mt-3">{visit.address}</p>
      {visit.secondary && <p className="text-xs text-muted-foreground mt-1">{visit.secondary}</p>}
      <div className="grid grid-cols-3 gap-2 mt-4">
        <button className="bg-primary text-primary-foreground rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 hover:opacity-90">
          <MessageCircle className="size-3.5" /> WhatsApp
        </button>
        <button className="glass rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-white/10">
          <Phone className="size-3.5" /> Call
        </button>
        <button className="glass rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-white/10">
          <MapPin className="size-3.5" /> Maps
        </button>
      </div>
    </article>
  );
}
