"use client";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";

type Variant = "primary" | "ghost" | "outline";
type Props = {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  magnetic?: boolean;
  arrow?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  size?: "md" | "lg";
};

const base =
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-display font-semibold tracking-tight transition-[background,box-shadow,color,border-color] duration-300 will-change-transform disabled:opacity-60 disabled:cursor-not-allowed select-none";

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-[linear-gradient(110deg,#665cff,#7c6bff_45%,#00b8ff)] shadow-[0_0_0_1px_rgba(255,255,255,.12)_inset,0_10px_40px_-10px_rgba(102,92,255,.8)] hover:shadow-[0_0_0_1px_rgba(255,255,255,.25)_inset,0_14px_60px_-8px_rgba(0,213,255,.65)]",
  ghost: "text-white bg-white/[.06] border border-white/10 hover:bg-white/[.1] hover:border-white/25 backdrop-blur-md",
  outline: "text-white border border-violet/60 hover:border-cyan hover:text-cyan",
};

export function Button({ href, children, variant = "primary", className, magnetic = true, arrow = true, type = "button", disabled, onClick, size = "md" }: Props) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.MouseEvent) => {
    if (!magnetic || !ref.current || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.22;
    const y = (e.clientY - r.top - r.height / 2) * 0.32;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ""; };

  const cls = cn(base, variants[variant], size === "lg" ? "h-14 px-8 text-[15px]" : "h-12 px-6 text-sm", "transition-transform", className);
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {arrow && (
        <ArrowUpRight aria-hidden className="relative z-10 size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (href) {
    const external = /^https?:\/\//.test(href);
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={cls}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </Link>
    );
  }
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type={type} disabled={disabled} onClick={onClick} className={cls} onMouseMove={onMove} onMouseLeave={onLeave}>
      {inner}
    </button>
  );
}
