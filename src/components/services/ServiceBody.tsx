import Link from "next/link";
import { ArrowUpRight, Check, Target } from "lucide-react";
import type { Service } from "@/types/content";
import { getService } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { ServiceIcon3D } from "./ServiceIcon3D";
import { industryPages } from "@/content/industries";

/** Shared body for service pages: intro/outcomes, capabilities, deliverables + process, industries, related. */
export function ServiceBody({ service }: { service: Service }) {
  const related = service.related.map(getService).filter(Boolean) as Service[];
  const inds = industryPages.filter((i) => i.keyServices?.includes(service.slug)).slice(0, 4);
  return (
    <>
      {/* Intro + outcomes */}
      <section className="section !pt-8" aria-labelledby="overview-title">
        <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading id="overview-title" eyebrow="Overview" title={`WHY ${service.shortName.toUpperCase()} MATTERS NOW`} />
            <Reveal className="mt-8 space-y-5 text-lg leading-relaxed text-mist">
              {service.intro.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </Reveal>
          </div>
          <Reveal as="ul" stagger={0.12} className="space-y-4 self-end">
            {service.outcomes.map((o, i) => (
              <li key={o.label} className="glass glow-border flex gap-5 rounded-3xl p-6">
                <span className="font-display text-3xl font-bold text-transparent [-webkit-text-stroke:1px_rgba(0,213,255,.7)]">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">{o.label}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mist">{o.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section overflow-hidden" aria-labelledby="capabilities-title">
        <div aria-hidden className="pointer-events-none absolute right-0 top-20 h-[500px] w-[500px] rounded-full bg-violet/10 blur-[140px]" />
        <div className="container-x relative">
          <SectionHeading id="capabilities-title" eyebrow="What's included" title={`OUR ${service.shortName.toUpperCase()}\nCAPABILITIES.`} />
          <Reveal as="ul" stagger={0.07} className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {service.features.map((f) => (
              <li key={f.title}>
                <TiltCard className="glass glow-border group h-full rounded-3xl p-7">
                  <ServiceIcon3D name={service.icon} accent={service.accent} className="!size-11 [&_svg]:!size-5" />
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{f.text}</p>
                </TiltCard>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Deliverables + process */}
      <section className="section" aria-labelledby="deliver-title">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading id="deliver-title" eyebrow="Deliverables" title="WHAT YOU GET." />
            <Reveal as="ul" stagger={0.06} className="mt-10 space-y-3">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 rounded-2xl border border-white/[.07] bg-white/[.02] p-4 text-white/90">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan"><Check className="size-3.5" aria-hidden /></span>
                  {d}
                </li>
              ))}
            </Reveal>
            <Reveal className="mt-10 glass rounded-3xl p-6">
              <h3 className="flex items-center gap-2 font-display font-semibold text-white"><Target className="size-4 text-cyan" aria-hidden /> Ideal for</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.idealFor.map((x) => <li key={x} className="rounded-full bg-white/[.06] px-3.5 py-1.5 text-sm text-white/80">{x}</li>)}
              </ul>
            </Reveal>
          </div>
          <div>
            <SectionHeading eyebrow="How we work" title="OUR APPROACH." />
            <Reveal as="ol" stagger={0.1} className="relative mt-10 space-y-6 border-l border-white/10 pl-8">
              {service.process.map((p, i) => (
                <li key={p.title} className="relative">
                  <span aria-hidden className="absolute -left-[45px] top-0 grid size-7 place-items-center rounded-full border border-cyan/50 bg-ink font-display text-xs text-cyan shadow-[0_0_16px_rgba(0,213,255,.4)]">{i + 1}</span>
                  <h3 className="font-display text-xl font-semibold text-white">{p.title}</h3>
                  <p className="mt-1.5 text-mist">{p.text}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Industries & related services (internal links) */}
      <section className="section !pt-0" aria-labelledby="related-title">
        <div className="container-x">
          <SectionHeading id="related-title" eyebrow="Explore more" title="RELATED SERVICES." />
          <Reveal as="ul" stagger={0.08} className="mt-12 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/${r.slug}/`} className="group glass glow-border flex h-full flex-col rounded-3xl p-7">
                  <ServiceIcon3D name={r.icon} accent={r.accent} />
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">{r.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-mist">{r.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white/70 group-hover:text-cyan">Learn about {r.shortName} <ArrowUpRight className="size-4" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </Reveal>
          {inds.length > 0 && (
            <Reveal className="mt-10 flex flex-wrap items-center gap-3">
              <span className="text-sm text-white/50">Popular for:</span>
              {inds.map((i) => (
                <Link key={i.slug} href={`/industries/${i.slug}/`} className="rounded-full border border-white/10 px-4 py-2 text-sm text-mist transition-colors hover:border-cyan/50 hover:text-white">{i.name} SEO</Link>
              ))}
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
