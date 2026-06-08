import { useTranslation } from "react-i18next";
import { SectionHeader } from "./Problem";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export function Faq() {
  const { t } = useTranslation();
  const items = t("faq.items", { returnObjects: true }) as {
    q: string;
    a: string;
  }[];

  return (
    <section id="faq" className="pt-16 md:pt-24 pb-2 md:pb-3 relative">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <SectionHeader
          eyebrow={t("faq.eyebrow")}
          title={t("faq.title")}
          subtitle={t("faq.subtitle")}
        />

        <div className="mt-14 faq-cards">
          <Accordion type="single" collapsible className="space-y-3">
            {items.map((item, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="faq-card glass-card rounded-2xl px-5 md:px-6 transition-all duration-300"
              >
                <AccordionTrigger className="py-5 text-left hover:no-underline group">
                  <div className="flex items-center gap-3.5">
                    <div className="size-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition">
                      <HelpCircle className="size-4 text-primary" />
                    </div>
                    <span className="text-[15px] font-semibold leading-snug tracking-tight">
                      {item.q}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-5 pl-[52px]">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.a}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

      </div>
    </section>
  );
}
