import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, CheckCircle2, Clock, Globe2 } from "lucide-react";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { getService } from "@/content/services";
import type { Service } from "@/types/content";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { GrowthChart } from "@/components/sections/GrowthChart";
import { SampleBadge } from "@/components/sections/CaseStudiesGrid";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCaseStudy((await params).slug);
  if (!c) return {};
  // Sample case studies are noindex until replaced with verified, approved results.
  return buildMetadata({ title: c.title, description: c.overview.slice(0, 155), path: `/case-studies/${c.slug}/`, noindex: c.isSample });
}

const months = ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"];

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCaseStudy((await params).slug);
  if (!c) notFound();
  const svc = c.services.map(getService).filter(Boolean) as Service[];
  const others = caseStudies.filter((x) => x.slug !== c.slug);

  return (
    <>
      <PageHero
        crumbs={[{ name: "Case Studies", path: "/case-studies/" }, { name: c.client, path: `/case-studies/${c.slug}/` }]}
        eyebrow={`${c.industry} · ${c.market}`}
        title={c.title}
        sub={c.overview}
        primary={null}
        visual={false}
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {c.isSample && <SampleBadge />}
          <span className="flex items-center gap-1.5 rounded-full bg-white/[.06] px-3 py-1 text-xs text-white/70"><Clock className="size-3.5" aria-hidden /> {c.duration}</span>
          <span className="flex items-center gap-1.5 rounded-full bg-white/[.06] px-3 py-1 text-xs text-white/70"><Globe2 className="size-3.5" aria-hidden /> {c.market}</span>
        </div>
      </PageHero>

      <section className="section !pt-0" aria-labelledby="results-title">
        <div className="container-x">
          <div className="glass rounded-[2rem] p-6 md:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 id="results-title" className="font-display text-2xl font-semibold text-white">Results{c.isSample && " (sample placeholders)"}</h2>
              <dl className="grid grid-cols-3 gap-6 md:gap-12">
                {c.results.map((r) => (
                  <div key={r.label}>
                    <dt className="text-xs uppercase tracking-wider text-white/60">{r.label}</dt>
                    <dd className="mt-1 font-display text-2xl font-bold text-gradient md:text-3xl">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <GrowthChart data={c.chart} labels={months} className="mt-10" height={180} label="Organic traffic index by month" />
            <p className="mt-3 text-xs text-white/60">Organic traffic index by month (hover to inspect){c.isSample && " — illustrative data"}.</p>
          </div>
        </div>
      </section>

      <section className="section !pt-0" aria-label="Challenge and strategy">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal className="glass rounded-3xl p-8">
            <SectionHeading eyebrow="The challenge" title="WHAT STOOD IN THE WAY" />
            <ul className="mt-8 space-y-4">
              {c.challenges.map((x) => <li key={x} className="flex gap-3 text-white/85"><AlertTriangle className="mt-1 size-4 shrink-0 text-rose-300" aria-hidden />{x}</li>)}
            </ul>
          </Reveal>
          <Reveal className="glass glow-border rounded-3xl p-8" delay={0.1}>
            <SectionHeading eyebrow="The strategy" title="WHAT WE IMPLEMENTED" />
            <ol className="mt-8 space-y-4">
              {c.strategy.map((x, i) => <li key={x} className="flex gap-3 text-white/85"><span className="font-display text-sm text-cyan">0{i + 1}</span>{x}</li>)}
            </ol>
          </Reveal>
        </div>
        <div className="container-x mt-10 flex flex-wrap items-center gap-3">
          <span className="text-sm text-white/50">Services used:</span>
          {svc.map((s) => <Link key={s.slug} href={`/${s.slug}/`} className="flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-sm text-mist hover:border-cyan/50 hover:text-white"><CheckCircle2 className="size-3.5 text-cyan" aria-hidden />{s.name}</Link>)}
        </div>
      </section>

      <section className="section !pt-0" aria-labelledby="more-cases">
        <div className="container-x">
          <h2 id="more-cases" className="font-display text-2xl font-semibold text-white">More case studies</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/case-studies/${o.slug}/`} className="glass block rounded-2xl p-6 hover:border-cyan/40"><span className="text-xs text-cyan">{o.industry}</span><span className="mt-2 block font-display text-lg text-white">{o.title}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCTA use3D={false} />
    </>
  );
}
