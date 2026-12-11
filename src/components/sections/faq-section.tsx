import type { FaqEntry } from "@/lib/content";
import { buildFaqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqSectionProps {
  heading?: string;
  intro?: string;
  faqs: readonly FaqEntry[];
  emitSchema?: boolean;
}

export function FaqSection({
  heading = "Frequently asked questions",
  intro,
  faqs,
  emitSchema = true,
}: FaqSectionProps) {
  if (!faqs.length) return null;

  return (
    <section className="border-t border-border py-16 md:py-24">
      {emitSchema ? <JsonLd data={buildFaqSchema(faqs)} /> : null}
      <div className="mx-auto grid max-w-[1360px] gap-10 px-6 md:px-12 lg:grid-cols-12 lg:gap-16 lg:px-16">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <h2 className="type-editorial-heading text-foreground">{heading}</h2>
          {intro ? (
            <p className="font-serif text-base leading-relaxed text-muted-foreground">
              {intro}
            </p>
          ) : null}
        </div>

        <div className="lg:col-span-8">
          <Accordion className="border-t border-border">
            {faqs.map((item, idx) => (
              <AccordionItem
                key={item.question}
                value={`faq-${idx}`}
                className="border-b border-border py-1"
              >
                <AccordionTrigger className="py-5 text-base font-medium text-foreground hover:no-underline hover:text-terracotta sm:text-lg">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-6 font-serif text-base leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
