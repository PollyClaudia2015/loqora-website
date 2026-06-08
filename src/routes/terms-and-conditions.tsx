import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { LegalLayout } from "@/components/LegalLayout";
import { LegalSections } from "@/components/LegalSections";
import { SITE_CONFIG } from "@/config/site-config";

export const Route = createFileRoute("/terms-and-conditions")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms & Conditions — LOQORA®" },
      {
        name: "description",
        content:
          "The terms and conditions that govern the use of LOQORA®'s website and operational coordination services.",
      },
      { property: "og:title", content: "Terms & Conditions — LOQORA®" },
      { property: "og:description", content: "The terms and conditions that govern the use of LOQORA®'s website and operational coordination services." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_CONFIG.domain}/terms-and-conditions` },
    ],
    links: [
      { rel: "canonical", href: `${SITE_CONFIG.domain}/terms-and-conditions` },
    ],
  }),
});

function TermsPage() {
  const { t } = useTranslation();
  const sections = t("legal.terms.sections", { returnObjects: true }) as Array<{
    h2: string;
    body?: string;
    bodyHtml?: string;
  }>;
  return (
    <LegalLayout title={t("legal.terms.title")} updated={t("legal.updated")}>
      <p>{t("legal.terms.intro")}</p>
      <LegalSections sections={sections} />
    </LegalLayout>
  );
}
