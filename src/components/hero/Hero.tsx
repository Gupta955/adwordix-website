"use client";
import { useEffect, useRef, useState } from "react";
import { Search, TrendingUp, Sparkles, ArrowUp, MousePointer2 } from "lucide-react";
import { Lazy3D } from "@/components/3d/Lazy3D";
import { CssOrb } from "@/components/3d/CssOrb";
import { Button } from "@/components/ui/Button";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { siteConfig } from "@/config/site";

const queries = ["best seo agency for saas", "how to rank in ai overviews", "geo vs seo explained", "white label seo partner", "technical seo audit"];

/** Typing search bar — a generic search UI (no third-party branding). */
function TypingSearch() {
  const [text, setText] = useState("");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setText(queries[0]); return; }
    let q = 0, i = 0, dir = 1, t: number;
    const tick = () => {
      const word = queries[q];
      i += dir;
      setText(word.slice(0, i));
      let delay = dir > 0 ? 55 + Math.random() * 60 : 25;
      if (i === word.length) { dir = -1; delay = 1800; }
      if (i === 0 && dir < 0) { dir = 1; q = (q + 1) % queries.length; delay = 350; }
      t = window.setTimeout(tick, delay);
    };
    t = window.setTimeout(tick, 1200);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className="glass flex w-[300px] items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_20px_60px_-20px_rgba(0,0,0,.8)]">
      <Search className="size-4 text-cyan" aria-hidden />
      <span className="flex-1 truncate text-sm text-white/90">
        {text}<span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-cyan" />
      </span>
      <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] text-white/60">↵</span>
    </div>
  );
}

/** Floating HTML layer that parallaxes with the pointer (depth via data-depth). */
function FloatingLayer() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const onMove = (e: PointerEvent) => { tx = e.clientX / window.innerWidth - 0.5; ty = e.clientY / window.innerHeight - 0.5; };
    const loop = () => {
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      items.forEach((it) => {
        const d = Number(it.dataset.depth);
        it.style.transform = `translate3d(${cx * d * -60}px, ${cy * d * -40}px, 0)`;
      });
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
      <div data-depth="1.2" className="absolute left-[60%] top-[21%] 2xl:left-[56%]">
        <div className="animate-float [animation-delay:-2s]"><TypingSearch /></div>
      </div>
      <div data-depth="0.8" className="absolute right-[5%] top-[30%]">
        <div className="glass animate-float rounded-2xl p-4 [animation-delay:-4s]">
          <p className="text-[10px] uppercase tracking-[.2em] text-white/50">Ranking</p>
          <p className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-white">#1 <ArrowUp className="size-4 text-emerald-300" /></p>
          <p className="text-[11px] text-white/50">target keyword</p>
        </div>
      </div>
      <div data-depth="1.5" className="absolute bottom-[22%] left-[58%]">
        <div className="glass flex animate-float items-center gap-2 rounded-full px-4 py-2 [animation-delay:-1s]">
          <Sparkles className="size-3.5 text-lilac" />
          <span className="text-xs text-white/85">Cited in AI answer</span>
        </div>
      </div>
      <div data-depth="0.6" className="absolute bottom-[15%] right-[8%]">
        <div className="glass animate-float rounded-2xl p-4 [animation-delay:-3s]">
          <p className="flex items-center gap-2 text-xs text-white/70"><TrendingUp className="size-3.5 text-cyan" /> Organic growth</p>
          <svg viewBox="0 0 120 40" className="mt-2 h-10 w-32">
            <defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stopColor="#665CFF" /><stop offset="1" stopColor="#00D5FF" /></linearGradient></defs>
            <path d="M0 36 L15 33 L30 34 L45 27 L60 25 L75 17 L90 14 L105 7 L120 3" fill="none" stroke="url(#hg)" strokeWidth="2.2" strokeLinecap="round" className="[stroke-dasharray:200] [stroke-dashoffset:200] animate-[dash-in_2.4s_1s_ease-out_forwards]" />
          </svg>
        </div>
      </div>
      {["SEO", "GEO", "AEO", "AI Overviews", "Entities"].map((k, i) => (
        <div key={k} data-depth={String(0.4 + (i % 3) * 0.5)} className="absolute" style={{ left: `${[62, 88, 68, 93, 58, 80][i]}%`, top: `${[12, 16, 46, 58, 86, 82][i]}%` }}>
          <span className="animate-float inline-block whitespace-nowrap rounded-full border border-white/10 bg-white/[.04] px-3 py-1 font-display text-[11px] tracking-wide text-white/55 backdrop-blur-sm" style={{ animationDelay: `${-i * 1.3}s` }}>
            {k}
          </span>
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 noise" aria-labelledby="hero-title">
      {/* Background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-70" />
        <div className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-violet/25 blur-[140px]" />
        <div className="absolute -right-20 bottom-0 h-[460px] w-[460px] rounded-full bg-cyan/15 blur-[140px]" />
      </div>

      {/* 3D */}
      <Lazy3D
        scene="hero"
        eager
        className="!absolute inset-0 -z-[5] lg:left-[22%]"
        fallback={<div className="absolute inset-0 grid place-items-center opacity-70 lg:place-items-center lg:pl-[18%] max-lg:translate-y-[22%]"><CssOrb /></div>}
      />
      <FloatingLayer />

      <div className="container-x relative">
        <div className="max-w-3xl">
          <p className="eyebrow mb-7 animate-[fade-up_1s_.1s_both]">{siteConfig.positioning}</p>
          <SplitHeadline
            as="h1"
            id="hero-title"
            text={"WE ENGINEER\nDIGITAL GROWTH."}
            onScroll={false}
            delay={0.25}
            gradientLastLine
            className="font-display text-[length:var(--text-display-xl)] font-bold leading-[0.88] tracking-[-0.035em] text-white"
          />
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-mist md:text-xl animate-[fade-up_1.2s_.7s_both]">
            Dominate Google, AI Overviews, ChatGPT, Gemini and the next generation of search engines with intelligent SEO strategies built for measurable business growth.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row animate-[fade-up_1.2s_.9s_both]">
            <Button href={siteConfig.audit.href} size="lg">Get Your Free SEO Audit</Button>
            <Button href="/services/" variant="ghost" size="lg">Explore Our Solutions</Button>
          </div>
        </div>
      </div>

      <div aria-hidden className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[.3em] text-white/60 md:flex">
        <MousePointer2 className="size-4 animate-bounce" />
        Scroll
      </div>
    </section>
  );
}
