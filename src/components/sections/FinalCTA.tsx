import { Lazy3D } from "@/components/3d/Lazy3D";
import { Button } from "@/components/ui/Button";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";

function PortalFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div className="relative size-[min(90vw,620px)]">
        <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#665cff,#00d5ff,#9b7bff,#665cff)] opacity-50 blur-3xl animate-[spin_14s_linear_infinite]" />
        <div className="absolute inset-[12%] rounded-full border-[10px] border-violet/30 blur-sm" />
        <div className="absolute inset-[22%] rounded-full bg-ink" />
      </div>
    </div>
  );
}

export function FinalCTA({
  title = "READY TO TURN YOUR WEBSITE\nINTO A GROWTH ENGINE?",
  text = "Let's identify your opportunities, uncover what's holding your website back and build an SEO strategy that delivers measurable results.",
  use3D = true,
}: { title?: string; text?: string; use3D?: boolean }) {
  return (
    <section className="relative isolate overflow-hidden py-32 md:py-44" aria-labelledby="cta-title">
      {use3D ? <Lazy3D scene="portal" className="!absolute inset-0 -z-10 opacity-90" fallback={<PortalFallback />} /> : <div className="absolute inset-0 -z-10 opacity-70"><PortalFallback /></div>}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,transparent_20%,#080b16_72%)]" />
      <div className="container-x text-center">
        <SplitHeadline id="cta-title" text={title} as="h2" className="mx-auto max-w-5xl font-display text-[length:var(--text-display-md)] font-bold uppercase leading-[0.95] text-white" />
        <Reveal delay={0.15}>
          <p className="mx-auto mt-7 max-w-2xl text-lg text-mist">{text}</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href={siteConfig.audit.href} size="lg">Get Free SEO Audit</Button>
            <Button href="/contact-us/" variant="ghost" size="lg">Talk to Our Experts</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
