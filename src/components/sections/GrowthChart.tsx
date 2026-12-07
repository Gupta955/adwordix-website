"use client";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/utils/cn";

/** Animated, interactive area chart (SVG). Hover/focus to inspect points. */
export function GrowthChart({ data, className, labels, height = 160, interactive = true, label = "Growth index" }: { data: number[]; className?: string; labels?: string[]; height?: number; interactive?: boolean; label?: string }) {
  const id = useId().replace(/:/g, "");
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const W = 400, H = height, pad = 8;
  const max = Math.max(...data) * 1.1, min = Math.min(...data) * 0.8;
  const pts = data.map((v, i) => [pad + (i / (data.length - 1)) * (W - pad * 2), H - pad - ((v - min) / (max - min)) * (H - pad * 2)] as const);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const area = `${line} L${W - pad} ${H} L${pad} ${H} Z`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setDrawn(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const months = labels ?? data.map((_, i) => `M${i + 1}`);

  return (
    <div className={cn("relative", className)}>
      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full overflow-visible"
        role="img"
        aria-label={`${label}: ${data.join(", ")}`}
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={`a${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#665CFF" stopOpacity=".45" />
            <stop offset="1" stopColor="#665CFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`l${id}`} x1="0" x2="1">
            <stop offset="0" stopColor="#9B7BFF" />
            <stop offset="1" stopColor="#00D5FF" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="white" strokeOpacity=".05" />)}
        <path d={area} fill={`url(#a${id})`} className="transition-opacity duration-[1500ms]" style={{ opacity: drawn ? 1 : 0 }} />
        <path
          d={line}
          fill="none"
          stroke={`url(#l${id})`}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          style={{ strokeDasharray: 1, strokeDashoffset: drawn ? 0 : 1, transition: "stroke-dashoffset 2.2s cubic-bezier(.16,1,.3,1)" }}
        />
        {interactive && pts.map((p, i) => (
          <g key={i} onMouseEnter={() => setHover(i)}>
            <rect x={p[0] - W / data.length / 2} y="0" width={W / data.length} height={H} fill="transparent" />
            <circle cx={p[0]} cy={p[1]} r={hover === i ? 5 : 0} fill="#00D5FF" className="transition-all duration-200" />
          </g>
        ))}
        {interactive && hover !== null && <line x1={pts[hover][0]} x2={pts[hover][0]} y1="0" y2={H} stroke="#00D5FF" strokeOpacity=".3" strokeDasharray="3 3" />}
      </svg>
      {interactive && hover !== null && (
        <div className="pointer-events-none absolute -top-2 rounded-lg border border-white/10 bg-ink-2/95 px-2.5 py-1.5 text-[11px] text-white shadow-xl" style={{ left: `${(pts[hover][0] / W) * 100}%`, transform: "translate(-50%, -100%)" }}>
          {months[hover]} · <span className="text-cyan">{data[hover]}</span>
        </div>
      )}
    </div>
  );
}
