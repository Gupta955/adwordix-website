import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/types/content";

/** Hero visual for service/industry pages: glass core + orbiting capability labels (unique per page). */
export function ServiceVisual({ icon, labels }: { icon: IconName; labels: string[] }) {
  const items = labels.slice(0, 6);
  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[460px] [perspective:1200px]">
      <div className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(102,92,255,.35),transparent_65%)] blur-2xl" />
      <div className="absolute inset-[6%] rounded-full border border-white/[.07]" />
      <div className="absolute inset-[20%] rounded-full border border-dashed border-cyan/25 animate-spin-slow" />
      <div className="absolute inset-[33%] grid place-items-center rounded-[2rem] border border-white/15 bg-gradient-to-br from-violet/40 via-ink-2/80 to-cyan/25 shadow-[0_40px_120px_-30px_rgba(102,92,255,.9)] backdrop-blur-xl animate-float [transform:rotateX(14deg)_rotateY(-16deg)]">
        <span className="absolute inset-[1px] rounded-[2rem] bg-[linear-gradient(150deg,rgba(255,255,255,.25),transparent_45%)]" />
        <Icon name={icon} className="relative size-16 text-white drop-shadow-[0_6px_20px_rgba(0,213,255,.6)]" />
      </div>
      <ul className="absolute inset-0 animate-[spin_70s_linear_infinite]">
        {items.map((l, i) => {
          const a = (i / items.length) * Math.PI * 2;
          return (
            <li key={l} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.cos(a) * 44}%`, top: `${50 + Math.sin(a) * 44}%` }}>
              <span className="glass block animate-[spin_70s_linear_infinite_reverse] whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs text-white/80">{l}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
