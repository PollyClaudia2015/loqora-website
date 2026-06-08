import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { LegalLayout } from "@/components/LegalLayout";
import { LegalSections } from "@/components/LegalSections";

export const Route = createFileRoute("/cookie-policy")({
  component: CookiePolicyPage,
  head: () => ({
    meta: [
      { title: "Cookie Policy — LOQORA®" },
      {
        name: "description",
        content:
          "Information about the cookies and similar technologies used on the LOQORA® website.",
      },
      { property: "og:title", content: "Cookie Policy — LOQORA®" },
      { property: "og:description", content: "Information about the cookies and similar technologies used on the LOQORA® website." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://loqora.es/cookie-policy" },
    ],
    links: [
      { rel: "canonical", href: "https://loqora.es/cookie-policy" },
    ],
  }),
});

function CookiePolicyPage() {
  const { t } = useTranslation();
  const sections = t("legal.cookies.sections", { returnObjects: true }) as Array<{
    h2: string;
    body?: string;
    bodyHtml?: string;
  }>;
  return (
    <LegalLayout title={t("legal.cookies.title")} updated={t("legal.updated")}>
      <p>{t("legal.cookies.intro")}</p>
      <LegalSections sections={sections} />
    </LegalLayout>
  );
}
