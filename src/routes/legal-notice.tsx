import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { LegalLayout } from "@/components/LegalLayout";
import { LegalSections } from "@/components/LegalSections";

export const Route = createFileRoute("/legal-notice")({
  component: LegalNoticePage,
  head: () => ({
    meta: [
      { title: "Legal Notice — LOQORA®" },
      {
        name: "description",
        content:
          "Legal notice of LOQORA® in compliance with LSSI-CE (Law 34/2002), the EU GDPR and the Spanish LOPDGDD.",
      },
      { property: "og:title", content: "Legal Notice — LOQORA®" },
      { property: "og:description", content: "Legal notice of LOQORA® in compliance with LSSI-CE (Law 34/2002), the EU GDPR and the Spanish LOPDGDD." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://loqora.es/legal-notice" },
    ],
    links: [
      { rel: "canonical", href: "https://loqora.es/legal-notice" },
    ],
  }),
});

function LegalNoticePage() {
  const { t } = useTranslation();
  const sections = t("legal.notice.sections", { returnObjects: true }) as Array<{
    h2: string;
    body?: string;
    bodyHtml?: string;
  }>;
  return (
    <LegalLayout title={t("legal.notice.title")} updated={t("legal.updated")}>
      <p>{t("legal.notice.intro")}</p>
      <LegalSections sections={sections} />
    </LegalLayout>
  );
}
