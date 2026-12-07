"use client";
import { useLayoutEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/animations/gsap";
import { cn } from "@/utils/cn";

type Props = {
  text: string;            // use "\n" for line breaks
  as?: "h1" | "h2" | "h3";
  className?: string;
  mode?: "words" | "chars";
  delay?: number;
  onScroll?: boolean;      // trigger on scroll (default) or immediately
  gradientLastLine?: boolean;
  id?: string;
};

/** Accessible split-text reveal: full text in aria-label, split spans aria-hidden. */
export function SplitHeadline({ text, as = "h2", className, mode = "words", delay = 0, onScroll = true, gradientLastLine, id }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const lines = text.split("\n");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !onScroll) return;
    const parts = el.querySelectorAll<HTMLElement>("[data-split]");
    if (prefersReducedMotion()) { parts.forEach((p) => (p.style.transform = "none")); return; }
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(parts, { y: 0, yPercent: 110, rotate: 4 }, {
        y: 0, yPercent: 0, rotate: 0, duration: 1.2, delay, ease: "expo.out", stagger: mode === "chars" ? 0.025 : 0.07,
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [delay, mode, onScroll]);

  const Tag = as;
  let idx = 0;
  const d = (step: number) => ({ animationDelay: `${delay + idx++ * step}s` });
  return (
    <Tag ref={ref} id={id} className={cn("split-headline", !onScroll && "split-css", className)} data-split-scroll={onScroll ? "" : undefined} aria-label={text.replace(/\n/g, " ")}>
      {lines.map((line, li) => (
        <span key={li} aria-hidden="true" className={cn("block", gradientLastLine && li === lines.length - 1 && "text-gradient-accent")}>
          {line.split(" ").map((word, wi) => (
            <span key={wi} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
              {mode === "chars" ? (
                word.split("").map((c, ci) => (
                  <span key={ci} data-split style={d(0.025)} className={cn("inline-block will-change-transform", gradientLastLine && li === lines.length - 1 && "text-gradient-accent")}>{c}</span>
                ))
              ) : (
                <span data-split style={d(0.07)} className={cn("inline-block will-change-transform", gradientLastLine && li === lines.length - 1 && "text-gradient-accent")}>{word}</span>
              )}
              {wi < line.split(" ").length - 1 && <span className="inline-block">&nbsp;</span>}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
