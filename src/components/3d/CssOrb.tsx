import { cn } from "@/utils/cn";

/**
 * Lightweight CSS/SVG "3D" orb used on mobile, reduced-motion, low-power devices
 * and inner-page heroes. Zero JS, GPU-friendly transforms only.
 */
export function CssOrb({ className, size = "lg" }: { className?: string; size?: "lg" | "md" | "sm" }) {
  const dim = size === "lg" ? "size-[min(78vw,520px)]" : size === "md" ? "size-[min(70vw,380px)]" : "size-56";
  return (
    <div aria-hidden className={cn("relative grid place-items-center [perspective:1000px]", className)}>
      <div className={cn("relative", dim)}>
        {/* glow */}
        <div className="absolute inset-[-18%] rounded-full bg-[radial-gradient(circle,rgba(102,92,255,.35),transparent_62%)] blur-2xl" />
        {/* rings */}
        <div className="absolute inset-[-12%] rounded-full border border-violet/40 [transform:rotateX(72deg)] animate-[spin_26s_linear_infinite]">
          <span className="absolute -top-1 left-1/2 size-2 rounded-full bg-violet shadow-[0_0_14px_#665cff]" />
        </div>
        <div className="absolute inset-[-24%] rounded-full border border-cyan/25 [transform:rotateX(76deg)_rotateY(18deg)] animate-[spin_38s_linear_infinite_reverse]">
          <span className="absolute top-1/2 -right-1 size-2.5 rounded-full bg-cyan shadow-[0_0_16px_#00d5ff]" />
        </div>
        {/* metallic sphere */}
        <div
          className="absolute inset-[14%] rounded-full animate-float"
          style={{
            background:
              "radial-gradient(circle at 32% 28%, #ffffff 0%, #d9d4ff 8%, #8c80ff 26%, #3b2fb8 52%, #120f3a 74%, #05060f 100%)",
            boxShadow: "inset -24px -30px 60px rgba(0,213,255,.35), inset 18px 22px 50px rgba(255,255,255,.18), 0 30px 120px -20px rgba(102,92,255,.7)",
          }}
        >
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_200deg,transparent_0deg,rgba(0,213,255,.35)_60deg,transparent_140deg,rgba(155,123,255,.3)_240deg,transparent_320deg)] mix-blend-screen animate-[spin_18s_linear_infinite]" />
          <div className="absolute left-[18%] top-[14%] h-[22%] w-[34%] rounded-full bg-white/50 blur-xl" />
        </div>
        {/* network dots */}
        <svg viewBox="0 0 200 200" className="absolute inset-[-10%] size-[120%] animate-[spin_60s_linear_infinite] opacity-80">
          {Array.from({ length: 22 }).map((_, i) => {
            const a = (i / 22) * Math.PI * 2;
            const r = 88 + (i % 3) * 6;
            const x = 100 + Math.cos(a) * r;
            const y = 100 + Math.sin(a) * r * 0.92;
            const a2 = ((i + 3) / 22) * Math.PI * 2;
            const x2 = 100 + Math.cos(a2) * 92;
            const y2 = 100 + Math.sin(a2) * 92 * 0.92;
            return (
              <g key={i}>
                <line x1={x} y1={y} x2={x2} y2={y2} stroke="#7f74ff" strokeOpacity=".18" strokeWidth=".4" />
                <circle cx={x} cy={y} r={i % 4 === 0 ? 1.6 : 1} fill={i % 2 ? "#00D5FF" : "#9B7BFF"} />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
