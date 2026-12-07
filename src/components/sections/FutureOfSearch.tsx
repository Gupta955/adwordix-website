"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { searchPillars } from "@/content/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/utils/cn";

const tilt = ["lg:[transform:rotateY(14deg)_translateZ(-20px)]", "lg:[transform:translateZ(30px)]", "lg:[transform:rotateY(-14deg)_translateZ(-20px)]"];

export function FutureOfSearch() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="section overflow-hidden" aria-labelledby="future-title">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/10 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeading id="future-title" eyebrow="The future of search" title={"SEARCH IS EVOLVING.\nYOUR STRATEGY SHOULD TOO."} align="center" description="Discovery now happens across ranked results, AI assistants and generative answers. We build visibility across all three." />

        <div className="relative mt-20 [perspective:1600px]">
          {/* Glowing data streams connecting the panels */}
          <svg aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-24 w-full -translate-y-1/2 lg:block" viewBox="0 0 1200 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="stream" x1="0" x2="1"><stop offset="0" stopColor="#665CFF" stopOpacity="0" /><stop offset=".5" stopColor="#00D5FF" /><stop offset="1" stopColor="#665CFF" stopOpacity="0" /></linearGradient>
            </defs>
            {[30, 50, 70].map((y, i) => (
              <path key={y} d={`M0 ${y} C 300 ${y - 30}, 400 ${y + 30}, 600 ${y} S 900 ${y - 30}, 1200 ${y}`} fill="none" stroke="url(#stream)" strokeWidth={i === 1 ? 1.6 : 0.8} strokeDasharray="4 8" className="animate-[flow_1.2s_linear_infinite]" style={{ animationDuration: `${1 + i * 0.4}s` }} />
            ))}
          </svg>

          <Reveal stagger={0.15} className="relative grid gap-6 lg:grid-cols-3 lg:gap-10 [transform-style:preserve-3d]">
            {searchPillars.map((p, i) => {
              const on = active === i;
              return (
                <article
                  key={p.id}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className={cn(
                    "glass glow-border group relative rounded-3xl bg-ink-2/70 p-8 transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] lg:min-h-[380px]",
                    tilt[i],
                    on && "lg:![transform:translateZ(60px)] shadow-[0_40px_120px_-30px_rgba(102,92,255,.7)]",
                  )}
                >
                  <div aria-hidden className={cn("absolute inset-0 rounded-3xl bg-[radial-gradient(500px_circle_at_50%_0%,rgba(0,213,255,.18),transparent_60%)] opacity-0 transition-opacity duration-700", on && "opacity-100")} />
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm text-white/60">0{i + 1}</span>
                      <span className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-cyan">{p.kicker}</span>
                    </div>
                    <h3 className="mt-10 font-display text-3xl font-semibold text-white">{p.title}</h3>
                    <ul className="mt-6 space-y-3">
                      {p.items.map((it) => (
                        <li key={it} className="flex items-center gap-3 text-mist">
                          <Check className="size-4 text-lilac" aria-hidden /> {it}
                        </li>
                      ))}
                    </ul>
                    <div className={cn("grid transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] lg:grid-rows-[0fr] lg:opacity-0", on && "lg:grid-rows-[1fr] lg:opacity-100")}>
                      <div className="overflow-hidden">
                        <p className="mt-6 border-t border-white/10 pt-6 text-sm leading-relaxed text-white/80">{p.detail}</p>
                        <Link href={p.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan">
                          Explore {p.title.toLowerCase()} <ArrowUpRight className="size-4" aria-hidden />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
