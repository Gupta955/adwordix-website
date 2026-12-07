import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/utils/cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("logo-mark", className)} aria-hidden="true">
      <defs>
        <linearGradient id="lm-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9B7BFF" />
          <stop offset=".55" stopColor="#665CFF" />
          <stop offset="1" stopColor="#00D5FF" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#lm-g)" opacity=".16" />
      <rect x="1.5" y="1.5" width="37" height="37" rx="10.5" fill="none" stroke="url(#lm-g)" strokeOpacity=".7" />
      <path d="M10 29 L18.5 11 L22 18.5" fill="none" stroke="url(#lm-g)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 24 H23" stroke="url(#lm-g)" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M22.5 29 L30 17" stroke="#00D5FF" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="30.5" cy="13" r="2.4" fill="#00D5FF" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label={`${siteConfig.name} home`}>
      <LogoMark className="size-9 transition-transform duration-700 group-hover:rotate-[-8deg]" />
      <span className="font-display text-xl font-bold tracking-tight text-white">
        Adword<span className="text-gradient-accent">ix</span>
      </span>
    </Link>
  );
}
