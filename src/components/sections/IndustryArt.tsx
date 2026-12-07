import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/types/content";

/**
 * Unique generative illustration per industry: an isometric platform with a
 * motif pattern derived from the industry (seeded), plus the industry glyph.
 */
const motifs: Record<string, (seed: number) => React.ReactNode> = {
  bars: () => [0.3, 0.55, 0.45, 0.8, 1].map((h, i) => <rect key={i} x={58 + i * 18} y={110 - h * 60} width="10" height={h * 60} rx="2" fill="url(#ia-g)" opacity={0.35 + h * 0.5} />),
  rings: () => [22, 36, 50].map((r, i) => <ellipse key={i} cx="100" cy="95" rx={r * 1.6} ry={r * 0.6} fill="none" stroke="url(#ia-g)" strokeOpacity={0.7 - i * 0.18} strokeWidth="1" strokeDasharray={i === 1 ? "3 5" : undefined} />),
  grid: () => Array.from({ length: 16 }).map((_, i) => <rect key={i} x={52 + (i % 4) * 26} y={52 + Math.floor(i / 4) * 16} width="20" height="10" rx="2" fill="url(#ia-g)" opacity={((i * 7) % 5) / 6 + 0.15} />),
  wave: () => [0, 1, 2].map((k) => <path key={k} d={`M30 ${90 + k * 12} Q 65 ${70 + k * 12} 100 ${90 + k * 12} T 170 ${90 + k * 12}`} fill="none" stroke="url(#ia-g)" strokeWidth="1.4" opacity={0.8 - k * 0.22} />),
  route: () => (
    <g>
      <path d="M40 120 C 70 60, 120 130, 160 60" fill="none" stroke="url(#ia-g)" strokeWidth="1.5" strokeDasharray="4 6" />
      {[[40, 120], [98, 98], [160, 60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="#00D5FF" opacity=".9" />)}
    </g>
  ),
  nodes: () => (
    <g>
      {[[60, 70], [140, 62], [100, 110], [50, 120], [150, 118]].map(([x, y], i, arr) => (
        <g key={i}>
          <line x1={x} y1={y} x2={arr[(i + 2) % arr.length][0]} y2={arr[(i + 2) % arr.length][1]} stroke="#7f74ff" strokeOpacity=".4" />
          <circle cx={x} cy={y} r="3.5" fill={i % 2 ? "#00D5FF" : "#9B7BFF"} />
        </g>
      ))}
    </g>
  ),
  pulse: () => <path d="M25 95 H70 L80 70 L92 120 L104 80 L112 95 H175" fill="none" stroke="url(#ia-g)" strokeWidth="1.8" strokeLinejoin="round" />,
  skyline: () => [28, 46, 36, 60, 42, 52].map((h, i) => <rect key={i} x={46 + i * 18} y={120 - h} width="14" height={h} rx="1.5" fill="url(#ia-g)" opacity={0.3 + (i % 3) * 0.2} />),
};

const byIcon: Partial<Record<IconName, keyof typeof motifs>> = {
  shopping: "bars", shirt: "wave", landmark: "pulse", plane: "route", building: "skyline", heart: "pulse",
  truck: "route", layers: "nodes", clapperboard: "rings", briefcase: "grid",
};

export function IndustryArt({ icon, seed = 0 }: { icon: IconName; seed?: number }) {
  const motif = motifs[byIcon[icon] ?? "rings"];
  return (
    <div aria-hidden className="relative h-40 overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_120%,rgba(102,92,255,.35),transparent_65%)]">
      <svg viewBox="0 0 200 160" className="absolute inset-0 size-full transition-transform duration-700 group-hover:scale-110">
        <defs>
          <linearGradient id="ia-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9B7BFF" />
            <stop offset="1" stopColor="#00D5FF" />
          </linearGradient>
        </defs>
        <polygon points="100,128 170,104 100,80 30,104" fill="#665CFF" opacity=".08" stroke="#665CFF" strokeOpacity=".25" />
        {motif(seed)}
      </svg>
      <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-white/15 bg-ink/60 backdrop-blur-md transition-transform duration-700 group-hover:-translate-y-[60%] group-hover:rotate-[-8deg]">
        <Icon name={icon} className="size-6 text-white" />
      </span>
    </div>
  );
}
