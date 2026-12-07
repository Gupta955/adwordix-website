"use client";
import { useLayoutEffect, useRef } from "react";
import { processSteps } from "@/content/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { getGsap, prefersReducedMotion } from "@/animations/gsap";

/** Horizontal pinned timeline on desktop (GSAP ScrollTrigger); vertical stack on mobile. */
export function ProcessTimeline() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const el = track.current!;
      const distance = () => el.scrollWidth - el.parentElement!.clientWidth;
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance() + window.innerHeight * 0.4}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      gsap.fromTo(line.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${distance() + window.innerHeight * 0.4}`, scrub: 0.8 } });
      const cards = el.querySelectorAll<HTMLElement>("[data-step]");
      cards.forEach((c) => {
        gsap.fromTo(c, { opacity: 0.25, y: 40 }, {
          opacity: 1, y: 0, ease: "power2.out",
          scrollTrigger: { trigger: c, containerAnimation: tween, start: "left 85%", end: "left 55%", scrub: true },
        });
      });
      return () => ScrollTrigger.getAll().forEach((st) => st.vars.containerAnimation === tween && st.kill());
    });
    mm.add("(max-width: 1023px)", () => {
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((c) => {
        gsap.fromTo(c, { opacity: 0, x: -24 }, { opacity: 1, x: 0, scrollTrigger: { trigger: c, start: "top 85%", once: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="relative overflow-hidden py-24 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pb-0 lg:pt-20" aria-labelledby="process-title">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-40" />
      <div className="container-x relative">
        <SectionHeading id="process-title" eyebrow="Our SEO process" title="FROM STRATEGY TO SCALE." description="A proven six-stage system that turns audits into compounding growth." />
      </div>
      <div className="relative mt-14 lg:mt-12">
        <div className="container-x overflow-visible">
          {/* glowing connector line */}
          <div aria-hidden className="absolute left-0 right-0 top-[46px] hidden h-px bg-white/10 lg:block">
            <div ref={line} className="h-full origin-left bg-gradient-to-r from-violet via-cyan to-lilac shadow-[0_0_20px_#00d5ff]" />
          </div>
          <ol ref={track} className="relative flex flex-col gap-6 border-l border-white/10 pl-8 lg:flex-row lg:gap-8 lg:border-l-0 lg:pl-0 lg:pr-[30vw]">
            {processSteps.map((s) => (
              <li key={s.n} data-step className="group relative lg:w-[360px] lg:shrink-0">
                <span aria-hidden className="absolute -left-[41px] top-7 size-4 rounded-full border-2 border-cyan bg-ink shadow-[0_0_14px_#00d5ff] lg:hidden" />
                <div className="relative mb-8 hidden lg:block">
                  <span className="relative grid size-[92px] place-items-center rounded-full border border-white/10 bg-ink-2 transition-all duration-500 group-hover:border-cyan/60 group-hover:shadow-[0_0_50px_-5px_rgba(0,213,255,.6)]">
                    <span className="absolute inset-2 rounded-full border border-dashed border-violet/40 animate-spin-slow" />
                    <Icon name={s.icon} className="size-8 text-white transition-transform duration-500 group-hover:scale-110 group-hover:text-cyan" />
                  </span>
                </div>
                <div className="glass glow-border rounded-3xl p-7 transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="flex items-center gap-4">
                    <span className="font-display text-5xl font-bold text-transparent [-webkit-text-stroke:1px_rgba(155,123,255,.7)]">{s.n}</span>
                    <span className="grid size-10 place-items-center rounded-xl bg-white/5 lg:hidden"><Icon name={s.icon} className="size-5 text-cyan" /></span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 text-mist">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
