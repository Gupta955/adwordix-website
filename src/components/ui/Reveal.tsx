"use client";
import { useLayoutEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/animations/gsap";
import { cn } from "@/utils/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "ul" | "ol" | "article" | "header";
  /** Reveal direct children one after another instead of the wrapper. */
  stagger?: number;
  y?: number;
  delay?: number;
  id?: string;
};

/**
 * Scroll-triggered fade-up. Elements are hidden by CSS only when JS is active
 * (html.js), so content is always visible to crawlers and no-JS users.
 */
export function Reveal({ children, className, as = "div", stagger, y = 28, delay = 0, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = stagger ? Array.from(el.children) as HTMLElement[] : [el];
    if (prefersReducedMotion()) {
      targets.forEach((t) => { t.style.opacity = "1"; t.style.transform = "none"; });
      return;
    }
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1, y: 0, duration: 1.1, delay, stagger: stagger || 0, ease: "expo.out", clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [stagger, y, delay]);

  const Tag = as as React.ElementType;
  return (
    <Tag ref={ref} id={id} className={cn(className)} data-reveal-root data-stagger={stagger ? "" : undefined}>
      {children}
    </Tag>
  );
}
