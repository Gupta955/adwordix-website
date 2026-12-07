import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/types/content";
import { cn } from "@/utils/cn";

const accents = {
  violet: "from-[#7d72ff] to-[#3a2fd0] shadow-[0_18px_40px_-12px_rgba(102,92,255,.9)]",
  cyan: "from-[#3fe3ff] to-[#0078c8] shadow-[0_18px_40px_-12px_rgba(0,213,255,.8)]",
  lilac: "from-[#b9a2ff] to-[#6a46e0] shadow-[0_18px_40px_-12px_rgba(155,123,255,.9)]",
};

/** Layered extruded "3D" icon tile — pure CSS, crisp at every size. */
export function ServiceIcon3D({ name, accent = "violet", className }: { name: IconName; accent?: keyof typeof accents; className?: string }) {
  return (
    <span aria-hidden className={cn("relative inline-grid size-14 place-items-center [transform-style:preserve-3d]", className)}>
      <span className="absolute inset-0 translate-x-1 translate-y-1.5 rounded-2xl bg-black/50 blur-[2px]" />
      <span className={cn("absolute inset-0 rounded-2xl bg-gradient-to-br transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]", accents[accent])} />
      <span className="absolute inset-[1px] rounded-[15px] bg-[linear-gradient(160deg,rgba(255,255,255,.45),rgba(255,255,255,0)_45%)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]" />
      <Icon name={name} className="relative size-6 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,.4)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[-6deg] group-hover:scale-110" />
    </span>
  );
}
