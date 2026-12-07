import type { FAQ } from "@/types/content";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";

export function FAQSection({ items, title = "FREQUENTLY ASKED\nQUESTIONS.", eyebrow = "FAQs", schema = true }: { items: FAQ[]; title?: string; eyebrow?: string; schema?: boolean }) {
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading id="faq-title" eyebrow={eyebrow} title={title} />
        <FAQAccordion items={items} />
      </div>
      {schema && <JsonLd data={faqSchema(items)} />}
    </section>
  );
}
