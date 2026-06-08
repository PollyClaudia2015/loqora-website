import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { LegalLayout } from "@/components/LegalLayout";
import { LegalSections } from "@/components/LegalSections";
import { SITE_CONFIG } from "@/config/site-config";

export const Route = createFileRoute("/privacy-policy")({
  component: PrivacyPolicyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy — LOQORA®" },
      {
        name: "description",
        content:
          "How LOQORA® collects, uses and protects personal data across its operational coordination services.",
      },
      { property: "og:title", content: "Privacy Policy — LOQORA®" },
      { property: "og:description", content: "How LOQORA® collects, uses and protects personal data across its operational coordination services." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_CONFIG.domain}/privacy-policy` },
    ],
    links: [
      { rel: "canonical", href: `${SITE_CONFIG.domain}/privacy-policy` },
    ],
  }),
});

function PrivacyPolicyPage() {
  const { t } = useTranslation();
  const sections = t("legal.privacy.sections", { returnObjects: true }) as Array<{
    h2: string;
    body?: string;
    bodyHtml?: string;
  }>;
  return (
    <LegalLayout title={t("legal.privacy.title")} updated={t("legal.updated")}>
      <p>{t("legal.privacy.intro")}</p>
      <LegalSections sections={sections} />
    </LegalLayout>
  );
}
