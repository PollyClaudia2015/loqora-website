import { useTranslation } from "react-i18next";
import { SectionHeader } from "./Problem";
import airtableIcon from "@/assets/stack/airtable.png";
import makeIcon from "@/assets/stack/make.png";
import hubspotIcon from "@/assets/stack/hubspot.png";
import googleIcon from "@/assets/stack/google.png";
import whatsappIcon from "@/assets/stack/whatsapp.png";
import openaiIcon from "@/assets/stack/openai.png";

const integrations = [
  { name: "Airtable", key: "Database", icon: airtableIcon, scale: 1.7 },
  { name: "Make", key: "Automation", icon: makeIcon, scale: 1.7 },
  { name: "HubSpot", key: "CRM", icon: hubspotIcon, scale: 1.7 },
  { name: "Google Calendar", key: "Schedule", icon: googleIcon, scale: 1.25 },
  { name: "WhatsApp", key: "Messaging", icon: whatsappIcon, scale: 1.25 },
  { name: "OpenAI", key: "AI", icon: openaiIcon, scale: 1.25 },
];

export function Stack() {
  const { t } = useTranslation();
  return (
    <section className="py-16 md:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeader
          eyebrow={t("stack.eyebrow")}
          title={t("stack.title")}
          subtitle={t("stack.subtitle")}
        />

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {integrations.map((i) => (
            <div
              key={i.name}
              className="glass-card rounded-2xl p-5 text-center hover:-translate-y-1 hover:border-primary/30 transition"
            >
              <div className="mx-auto size-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center mb-3 overflow-hidden">
                <img src={i.icon} alt={`${i.name} logo`} className="object-contain" style={{ width: `${i.scale * 100}%`, height: `${i.scale * 100}%` }} loading="lazy" />
              </div>
              <div className="font-semibold text-sm">{i.name}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{t(`stack.items.${i.key}`)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
