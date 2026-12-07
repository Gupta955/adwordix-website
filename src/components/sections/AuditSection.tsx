import { CheckCircle2 } from "lucide-react";
import { services } from "@/content/services";
import { AuditForm } from "@/components/forms/AuditForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export const serviceNames = services.map((s) => s.name);

export function AuditSection({ defaultService, title = "GET YOUR FREE\nSEO AUDIT.", id = "audit" }: { defaultService?: string; title?: string; id?: string }) {
  return (
    <section id={id} className="section scroll-mt-24" aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <div className="glass relative overflow-hidden rounded-[2.5rem] p-6 sm:p-10 lg:p-14">
          <div aria-hidden className="absolute -left-24 -top-24 size-80 rounded-full bg-violet/25 blur-[110px]" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <SectionHeading id={`${id}-title`} eyebrow="Free audit" title={title} description="Get a prioritised view of what's holding your visibility back — across Google and AI search." />
              <Reveal as="ul" stagger={0.08} className="mt-8 space-y-3">
                {["Technical health and Core Web Vitals review", "Content and keyword gap analysis", "Backlink profile snapshot", "AI search visibility spot-check", "Top 5 priority opportunities"].map((x) => (
                  <li key={x} className="flex items-center gap-3 text-sm text-white/85"><CheckCircle2 className="size-4 text-cyan" aria-hidden /> {x}</li>
                ))}
              </Reveal>
            </div>
            <AuditForm services={serviceNames} defaultService={defaultService} />
          </div>
        </div>
      </div>
    </section>
  );
}
