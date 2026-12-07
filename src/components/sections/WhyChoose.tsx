"use client";
import { useState } from "react";
import { whyChoose } from "@/content/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { CssOrb } from "@/components/3d/CssOrb";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/utils/cn";

/** Central 3D object with orbiting feature nodes (desktop) / feature grid (mobile). */
export function WhyChoose() {
  const [active, setActive] = useState(0);
  const item = whyChoose[active];
  return (
    <section className="section overflow-hidden" aria-labelledby="why-title">
      <div className="container-x">
        <SectionHeading id="why-title" eyebrow="Why choose Adwordix" title={"MORE THAN AN SEO AGENCY.\nYOUR DIGITAL GROWTH PARTNER."} align="center" />

        {/* Desktop orbit */}
        <div className="relative mx-auto mt-16 hidden aspect-square max-w-[760px] lg:block">
          <div aria-hidden className="absolute inset-[8%] rounded-full border border-white/[.06]" />
          <div aria-hidden className="absolute inset-[22%] rounded-full border border-dashed border-violet/25 animate-spin-slow" />
          <div className="absolute inset-0 grid place-items-center">
            <CssOrb size="sm" />
          </div>
          {/* active detail in centre */}
          <div className="pointer-events-none absolute inset-[32%] grid place-items-center text-center" aria-live="polite">
            <div className="rounded-3xl bg-ink/40 p-4 backdrop-blur-sm">
              <p className="font-display text-lg font-semibold text-white">{item.title}</p>
              <p className="mt-2 text-sm text-mist">{item.text}</p>
            </div>
          </div>
          <ul className="absolute inset-0 animate-[spin_90s_linear_infinite] hover:[animation-play-state:paused] has-[:focus-visible]:[animation-play-state:paused]">
            {whyChoose.map((w, i) => {
              const angle = (i / whyChoose.length) * Math.PI * 2 - Math.PI / 2;
              const x = 50 + Math.cos(angle) * 42;
              const y = 50 + Math.sin(angle) * 42;
              return (
                <li key={w.title} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                    className={cn(
                      "glass flex w-44 animate-[spin_90s_linear_infinite_reverse] flex-col items-center gap-2 rounded-2xl p-4 text-center transition-all duration-500 [animation-play-state:inherit]",
                      active === i ? "border-cyan/50 shadow-[0_0_40px_-6px_rgba(0,213,255,.6)]" : "hover:border-white/25",
                    )}
                  >
                    <span className={cn("grid size-10 place-items-center rounded-xl transition-colors", active === i ? "bg-gradient-to-br from-violet to-cyan text-white" : "bg-white/5 text-lilac")}>
                      <Icon name={w.icon} className="size-5" />
                    </span>
                    <span className="text-xs font-semibold leading-tight text-white">{w.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mobile grid */}
        <Reveal as="ul" stagger={0.05} className="mt-14 grid gap-4 sm:grid-cols-2 lg:hidden">
          {whyChoose.map((w) => (
            <li key={w.title} className="glass flex gap-4 rounded-2xl p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet/60 to-cyan/40"><Icon name={w.icon} className="size-5 text-white" /></span>
              <div>
                <h3 className="font-display font-semibold text-white">{w.title}</h3>
                <p className="mt-1 text-sm text-mist">{w.text}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
