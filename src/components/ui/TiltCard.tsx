"use client";
import { useRef } from "react";
import { cn } from "@/utils/cn";

/** Pointer-driven 3D tilt with a moving specular highlight. Disabled for touch & reduced motion. */
export function TiltCard({ children, className, max = 9, as = "div" }: { children: React.ReactNode; className?: string; max?: number; as?: "div" | "article" | "li" }) {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef(0);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (!ref.current) return;
      ref.current.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateZ(0)`;
      ref.current.style.setProperty("--mx", `${px * 100}%`);
      ref.current.style.setProperty("--my", `${py * 100}%`);
    });
  };
  const leave = () => {
    cancelAnimationFrame(frame.current);
    if (ref.current) ref.current.style.transform = "";
  };

  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={cn("group/tilt relative transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] [transform-style:preserve-3d]", className)}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(155,123,255,.16), transparent 45%)" }}
      />
      {children}
    </Tag>
  );
}
