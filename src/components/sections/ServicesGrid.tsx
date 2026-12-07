import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { ServiceIcon3D } from "@/components/services/ServiceIcon3D";
import { Button } from "@/components/ui/Button";

export function ServicesGrid({ heading = true, exclude }: { heading?: boolean; exclude?: string }) {
  const list = exclude ? services.filter((s) => s.slug !== exclude) : services;
  return (
    <section className="section overflow-hidden" aria-labelledby={heading ? "services-title" : undefined} aria-label={heading ? undefined : "All services"}>
      <div aria-hidden className="pointer-events-none absolute -right-40 top-40 h-[600px] w-[600px] rounded-full bg-cyan/10 blur-[160px] animate-pulse-glow" />
      <div aria-hidden className="pointer-events-none absolute -left-40 bottom-20 h-[500px] w-[500px] rounded-full bg-violet/15 blur-[160px] animate-pulse-glow [animation-delay:-1.6s]" />
      <div className="container-x relative">
        {heading && (
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading id="services-title" eyebrow="Our services" title={"EVERYTHING YOUR BUSINESS\nNEEDS TO GROW DIGITALLY."} />
            <Reveal><Button href="/contact-us/" variant="ghost">Discuss your goals</Button></Reveal>
          </div>
        )}
        <Reveal as="ul" stagger={0.06} className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((s, i) => (
            <li key={s.slug} className="h-full">
              <TiltCard className="glass glow-border h-full rounded-3xl">
                <Link href={`/${s.slug}/`} className="group relative flex h-full flex-col p-7">
                  <div className="flex items-start justify-between">
                    <ServiceIcon3D name={s.icon} accent={s.accent} />
                    <span className="font-display text-xs text-white/60">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-8 font-display text-xl font-semibold text-white">{s.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{s.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white/70 transition-colors group-hover:text-cyan">
                    Explore {s.shortName}
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                </Link>
              </TiltCard>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
