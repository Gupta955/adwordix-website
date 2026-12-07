import Link from "next/link";
import { ArrowUpRight, AlertTriangle, CheckCircle2 } from "lucide-react";
import { industries, industryHref } from "@/content/industries";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { IndustryArt } from "./IndustryArt";

export function IndustriesGrid({ heading = true }: { heading?: boolean }) {
  return (
    <section className="section" aria-labelledby={heading ? "industries-title" : undefined} aria-label={heading ? undefined : "Industries"}>
      <div className="container-x">
        {heading && <SectionHeading id="industries-title" eyebrow="Industries we serve" title={"INDUSTRY-SPECIFIC STRATEGIES.\nMEASURABLE GROWTH."} description="Every sector has its own search behaviour, regulations and competitors. Hover a card to see the challenges we solve." />}
        <Reveal as="ul" stagger={0.06} className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {industries.map((ind, i) => (
            <li key={ind.slug}>
              <Link
                href={industryHref(ind)}
                className="group glass glow-border relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-3xl p-4 focus-visible:outline-none"
                aria-label={`${ind.name} SEO${ind.hasPage ? "" : " — talk to us"}`}
              >
                <IndustryArt icon={ind.icon} seed={i} />
                <div className="flex flex-1 flex-col px-2 pt-5 transition-all duration-500 group-hover:opacity-0 group-hover:-translate-y-3 group-focus-visible:opacity-0">
                  <h3 className="font-display text-lg font-semibold text-white">{ind.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{ind.summary}</p>
                </div>
                {/* Hover reveal: challenges & solutions */}
                <div className="absolute inset-x-0 bottom-0 top-[38%] flex translate-y-6 flex-col bg-gradient-to-t from-ink via-ink/95 to-ink/80 px-6 pb-6 pt-5 opacity-0 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <p className="font-display text-sm font-semibold text-white">{ind.name}</p>
                  <p className="mt-3 flex items-start gap-2 text-xs text-rose-200/90"><AlertTriangle className="mt-0.5 size-3.5 shrink-0" aria-hidden /> {ind.challenges[0]}</p>
                  <p className="mt-2 flex items-start gap-2 text-xs text-rose-200/90"><AlertTriangle className="mt-0.5 size-3.5 shrink-0" aria-hidden /> {ind.challenges[1]}</p>
                  <p className="mt-3 flex items-start gap-2 text-xs text-cyan"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0" aria-hidden /> {ind.solutions[0]}</p>
                  <p className="mt-2 flex items-start gap-2 text-xs text-cyan"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0" aria-hidden /> {ind.solutions[1]}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-white">
                    {ind.hasPage ? "View strategy" : "Talk to a specialist"} <ArrowUpRight className="size-3.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
