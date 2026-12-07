import {
  Search, Sparkles, Network, MessageSquareText, Cpu, MapPin, EyeOff, Link2, PenTool, Target, Share2, Code2,
  ShoppingBag, Shirt, Landmark, Plane, Building2, HeartPulse, Truck, Clapperboard, Briefcase, Layers, BarChart3,
  Rocket, ShieldCheck, Users, Compass, Gauge, Globe, BrainCircuit, FileText, TrendingUp, type LucideProps,
} from "lucide-react";
import type { IconName } from "@/types/content";

const map: Record<IconName, React.ComponentType<LucideProps>> = {
  search: Search, sparkles: Sparkles, network: Network, message: MessageSquareText, cpu: Cpu, "map-pin": MapPin,
  "eye-off": EyeOff, link: Link2, pen: PenTool, target: Target, share: Share2, code: Code2, shopping: ShoppingBag,
  shirt: Shirt, landmark: Landmark, plane: Plane, building: Building2, heart: HeartPulse, truck: Truck,
  clapperboard: Clapperboard, briefcase: Briefcase, layers: Layers, "bar-chart": BarChart3, rocket: Rocket,
  shield: ShieldCheck, users: Users, compass: Compass, gauge: Gauge, globe: Globe, brain: BrainCircuit,
  "file-text": FileText, trending: TrendingUp,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = map[name] ?? Sparkles;
  return <C aria-hidden="true" strokeWidth={1.6} {...props} />;
}

/** Brand glyphs (lucide no longer ships brand icons). Simple, generic marks. */
export function SocialIcon({ name, className }: { name: string; className?: string }) {
  const common = { className, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true } as const;
  switch (name) {
    case "linkedin":
      return <svg {...common}><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.16-.02-2.64-1.61-2.64-1.61 0-1.86 1.26-1.86 2.56v4.92h-4v-11Z"/></svg>;
    case "facebook":
      return <svg {...common}><path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.55V4.63c-.27-.04-1.19-.12-2.26-.12-2.24 0-3.77 1.37-3.77 3.88v2.17H7.95v2.94h2.53V21h3.02Z"/></svg>;
    case "instagram":
      return <svg {...common}><path d="M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.12 1.12 0 1 1-2.24 0 1.12 1.12 0 0 1 2.24 0ZM12 4.6c2.4 0 2.69 0 3.64.05 2.44.11 3.58 1.27 3.69 3.69.04.95.05 1.24.05 3.66s0 2.71-.05 3.66c-.11 2.42-1.25 3.58-3.69 3.69-.95.04-1.23.05-3.64.05s-2.69 0-3.64-.05c-2.45-.11-3.58-1.27-3.69-3.69-.04-.95-.05-1.24-.05-3.66s0-2.71.05-3.66c.11-2.42 1.25-3.58 3.69-3.69.95-.04 1.24-.05 3.64-.05ZM12 3c-2.44 0-2.75 0-3.71.05-3.27.15-5.09 1.96-5.24 5.24C3 9.25 3 9.56 3 12s0 2.75.05 3.71c.15 3.27 1.96 5.09 5.24 5.24.96.04 1.27.05 3.71.05s2.75 0 3.71-.05c3.27-.15 5.09-1.96 5.24-5.24.04-.96.05-1.27.05-3.71s0-2.75-.05-3.71c-.15-3.27-1.96-5.09-5.24-5.24C14.75 3 14.44 3 12 3Z"/></svg>;
    case "youtube":
      return <svg {...common}><path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.82.42A2.5 2.5 0 0 0 2.42 7.2C2 8.75 2 12 2 12s0 3.25.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15V9l5.2 3L10 15Z"/></svg>;
    default:
      return null;
  }
}
