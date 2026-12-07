"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/content/people";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Draggable testimonial carousel with arrow + keyboard navigation. */
export function Testimonials() {
  const viewport = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  useEffect(() => {
    const measure = () => {
      const first = trackRef.current?.children[0] as HTMLElement | undefined;
      if (!first || !viewport.current || !trackRef.current) return;
      const gap = 24;
      const s = first.offsetWidth + gap;
      setStep(s);
      const visible = Math.max(1, Math.floor((viewport.current.offsetWidth + gap) / s));
      setMaxIndex(Math.max(0, testimonials.length - visible));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const controls = animate(x, -index * step, { type: "spring", stiffness: 260, damping: 34 });
    return () => controls.stop();
  }, [index, step, x]);

  const go = (d: number) => setIndex((i) => Math.min(maxIndex, Math.max(0, i + d)));

  return (
    <section className="section overflow-hidden" aria-labelledby="testimonials-title" aria-roledescription="carousel">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading id="testimonials-title" eyebrow="Client voices" title={"WHAT OUR\nPARTNERS SAY."} />
          <div className="flex gap-3">
            <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous testimonial" className="grid size-12 place-items-center rounded-full border border-white/15 transition-all hover:border-cyan hover:text-cyan disabled:opacity-30">
              <ArrowLeft className="size-5" aria-hidden />
            </button>
            <button type="button" onClick={() => go(1)} disabled={index >= maxIndex} aria-label="Next testimonial" className="grid size-12 place-items-center rounded-full border border-white/15 transition-all hover:border-cyan hover:text-cyan disabled:opacity-30">
              <ArrowRight className="size-5" aria-hidden />
            </button>
          </div>
        </div>

        <div
          ref={viewport}
          className="mt-14 cursor-grab active:cursor-grabbing"
          tabIndex={0}
          role="group"
          aria-label="Testimonials, use left and right arrow keys to navigate"
          onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        >
          <motion.ul
            ref={trackRef}
            className="flex gap-6"
            style={{ x }}
            drag="x"
            dragConstraints={{ left: -maxIndex * step, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              const raw = Math.round((-x.get() - info.velocity.x * 0.2) / (step || 1));
              const next = Math.min(maxIndex, Math.max(0, raw));
              setIndex(next);
              animate(x, -next * step, { type: "spring", stiffness: 260, damping: 34 });
            }}
          >
            {testimonials.map((t, i) => (
              <li key={i} aria-roledescription="slide" aria-label={`${i + 1} of ${testimonials.length}`} className="glass glow-border relative flex w-[86vw] shrink-0 select-none flex-col rounded-3xl p-8 sm:w-[440px]">
                <Quote className="size-8 text-violet" aria-hidden />
                {t.isPlaceholder && <span className="absolute right-6 top-7 rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-200">Placeholder</span>}
                <blockquote className="mt-6 flex-1 text-lg leading-relaxed text-white/90">{t.quote}</blockquote>
                <div className="mt-8 flex items-center gap-4 border-t border-white/[.08] pt-6">
                  <span aria-hidden className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan font-display font-bold text-white">
                    {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{t.name}</p>
                    <p className="text-sm text-mist">{t.company} · {t.industry}</p>
                  </div>
                </div>
              </li>
            ))}
          </motion.ul>
        </div>
        <div className="mt-8 flex justify-center gap-2" aria-hidden>
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-cyan" : "w-1.5 bg-white/20"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
