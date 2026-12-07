import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { industryPages, getIndustry } from "@/content/industries";
import { getService } from "@/content/services";
import type { Service } from "@/types/content";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { ServiceIcon3D } from "@/components/services/ServiceIcon3D";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AuditSection } from "@/components/sections/AuditSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";

export const dynamicParams = false;
export const generateStaticParams = () => industryPages.map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const i = getIndustry((await params).slug);
  if (!i?.seo) return {};
  return buildMetadata({ title: i.seo.title, description: i.seo.description, path: `/industries/${i.slug}/` });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const ind = getIndustry((await params).slug);
  if (!ind || !ind.seo || !ind.hero) notFound();
  const path = `/industries/${ind.slug}/`;
  const keyServices = (ind.keyServices ?? []).map(getService).filter(Boolean) as Service[];
  const others = industryPages.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries/" }, { name: `${ind.name} SEO`, path }]}
        eyebrow={`${ind.name} SEO`}
        title={ind.hero.headline}
        sub={ind.hero.sub}
        primary={{ label: "Get a Free Audit", href: "#audit" }}
        secondary={{ label: "Talk to a specialist", href: "/contact-us/" }}
        visual={<ServiceVisual icon={ind.icon} labels={(ind.playbook ?? []).map((p) => p.title).concat(["SEO", "AI Search"])} />}
      />

      <section className="section !pt-8" aria-labelledby="ind-overview">
        <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading id="ind-overview" eyebrow="The landscape" title={`SEARCH IN\n${ind.name.toUpperCase()}.`} />
            <Reveal className="mt-8 space-y-5 text-lg leading-relaxed text-mist">
              {(ind.intro ?? []).map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </Reveal>
          </div>
          <div className="grid gap-4 self-end">
            <Reveal className="glass rounded-3xl p-7">
              <h3 className="font-display text-lg font-semibold text-white">Common challenges</h3>
              <ul className="mt-4 space-y-3">
                {ind.challenges.map((c) => <li key={c} className="flex gap-3 text-sm text-white/80"><AlertTriangle className="mt-0.5 size-4 shrink-0 text-rose-300" aria-hidden />{c}</li>)}
              </ul>
            </Reveal>
            <Reveal className="glass glow-border rounded-3xl p-7" delay={0.1}>
              <h3 className="font-display text-lg font-semibold text-white">How we solve them</h3>
              <ul className="mt-4 space-y-3">
                {ind.solutions.map((c) => <li key={c} className="flex gap-3 text-sm text-white/80"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden />{c}</li>)}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="playbook-title">
        <div className="container-x">
          <SectionHeading id="playbook-title" eyebrow="Our playbook" title={`THE ${ind.name.toUpperCase()}\nGROWTH PLAYBOOK.`} />
          <Reveal as="ol" stagger={0.08} className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {(ind.playbook ?? []).map((p, i) => (
              <li key={p.title} className="glass glow-border rounded-3xl p-7">
                <span className="font-display text-4xl font-bold text-transparent [-webkit-text-stroke:1px_rgba(155,123,255,.7)]">0{i + 1}</span>
                <h3 className="mt-6 font-display text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{p.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section !pt-0" aria-labelledby="ind-services">
        <div className="container-x">
          <SectionHeading id="ind-services" eyebrow="Recommended services" title="WHERE WE'D START." />
          <Reveal as="ul" stagger={0.08} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {keyServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}/`} className="group glass flex h-full flex-col rounded-3xl p-6 transition-colors hover:border-cyan/40">
                  <ServiceIcon3D name={s.icon} accent={s.accent} />
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">{s.name}</h3>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm text-white/60 group-hover:text-cyan">{s.shortName} for {ind.name.toLowerCase()} <ArrowUpRight className="size-4" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </Reveal>
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <span className="text-sm text-white/50">Other industries:</span>
            {others.map((o) => (
              <Link key={o.slug} href={`/industries/${o.slug}/`} className="rounded-full border border-white/10 px-4 py-2 text-sm text-mist transition-colors hover:border-cyan/50 hover:text-white">{o.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <AuditSection title={`FREE ${ind.name.toUpperCase()}\nSEO AUDIT.`} />
      {ind.faqs && <FAQSection items={ind.faqs} title={`${ind.name.toUpperCase()} SEO\nQUESTIONS.`} />}
      <FinalCTA use3D={false} />
      <JsonLd data={serviceSchema({ name: `${ind.name} SEO`, description: ind.seo.description, path, serviceType: "Search engine optimization" })} />
    </>
  );
}
