import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { caseStudies } from "@/content/case-studies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { GrowthChart } from "./GrowthChart";

export function SampleBadge() {
  return <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-200">Sample — replace with verified results</span>;
}

export function CaseStudiesGrid({ heading = true, limit }: { heading?: boolean; limit?: number }) {
  const list = limit ? caseStudies.slice(0, limit) : caseStudies;
  return (
    <section className="section" aria-labelledby={heading ? "cases-title" : undefined} aria-label={heading ? undefined : "Case studies"}>
      <div className="container-x">
        {heading && (
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading id="cases-title" eyebrow="Case studies" title={"REAL STRATEGIES.\nMEASURABLE RESULTS."} />
            <Reveal><Button href="/case-studies/" variant="ghost">All case studies</Button></Reveal>
          </div>
        )}
        <Reveal as="ul" stagger={0.1} className="mt-16 grid gap-6 lg:grid-cols-3">
          {list.map((c) => (
            <li key={c.slug}>
              <Link href={`/case-studies/${c.slug}/`} className="group glass glow-border flex h-full flex-col rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/[.06] px-3 py-1 text-xs text-white/80">{c.industry}</span>
                  <span className="rounded-full bg-white/[.06] px-3 py-1 text-xs text-white/60">{c.market}</span>
                  {c.isSample && <SampleBadge />}
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-white">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist line-clamp-3">{c.overview}</p>
                <GrowthChart data={c.chart} className="mt-6" height={120} label="Sample organic traffic index" />
                <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[.08] pt-5">
                  {c.results.map((r) => (
                    <div key={r.label}>
                      <dt className="text-[10px] uppercase tracking-wider text-white/60">{r.label}</dt>
                      <dd className="mt-1 font-display text-lg font-semibold text-white">{r.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto flex items-center justify-between pt-6 text-sm">
                  <span className="flex items-center gap-1.5 text-white/50"><Clock className="size-3.5" aria-hidden /> {c.duration}</span>
                  <span className="flex items-center gap-1 font-semibold text-white/80 group-hover:text-cyan">Read case <ArrowUpRight className="size-4" aria-hidden /></span>
                </div>
              </Link>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
