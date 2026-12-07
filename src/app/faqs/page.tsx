import { buildMetadata, faqSchema } from "@/lib/seo";
import { faqGroups, allFaqs } from "@/content/faqs";
import { PageHero } from "@/components/ui/PageHero";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = buildMetadata({
  title: "SEO, GEO & White Label FAQs",
  description: "Answers to common questions about working with Adwordix, SEO timelines, AI search visibility, GEO vs AEO, pricing and white-label partnerships.",
  path: "/faqs/",
});

export default function FAQsPage() {
  return (
    <>
      <PageHero compact crumbs={[{ name: "FAQs", path: "/faqs/" }]} eyebrow="FAQs" title={"Questions,\nanswered."} sub="Everything you need to know about how we work. Can't find your answer? Ask us directly." primary={{ label: "Ask a question", href: "/contact-us/#message" }} visual={false}>
        <nav aria-label="FAQ categories" className="mt-8 flex flex-wrap gap-2">
          {faqGroups.map((g) => <a key={g.id} href={`#${g.id}`} className="rounded-full border border-white/10 px-4 py-2 text-sm text-mist hover:border-cyan/50 hover:text-white">{g.title}</a>)}
        </nav>
      </PageHero>
      {faqGroups.map((g) => (
        <section key={g.id} id={g.id} className="section !pt-0 scroll-mt-24" aria-labelledby={`${g.id}-title`}>
          <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <h2 id={`${g.id}-title`} className="font-display text-3xl font-bold uppercase text-white">{g.title}</h2>
            <FAQAccordion items={g.items} />
          </div>
        </section>
      ))}
      <FinalCTA use3D={false} />
      <JsonLd data={faqSchema(allFaqs)} />
    </>
  );
}
