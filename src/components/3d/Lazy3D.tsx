"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useCanRender3D } from "@/hooks/useCanRender3D";
import { cn } from "@/utils/cn";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });
const PortalScene = dynamic(() => import("./PortalScene"), { ssr: false });

const scenes = { hero: HeroScene, portal: PortalScene };

/**
 * Mounts a WebGL scene only when (a) the device can handle it and (b) it's near
 * the viewport. Pauses rendering when offscreen. Otherwise renders `fallback`.
 */
export function Lazy3D({ scene, fallback, className, eager = false }: { scene: keyof typeof scenes; fallback: React.ReactNode; className?: string; eager?: boolean }) {
  const { ready, full } = useCanRender3D();
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(eager);
  const [visible, setVisible] = useState(true);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting) setNear(true);
    }, { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (ready && full && near) {
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }
  }, [ready, full, near]);

  const Scene = scenes[scene];
  const use3D = ready && full && near;
  return (
    <div ref={ref} className={cn("relative", className)}>
      {/* Fallback stays until the canvas fades in, so there's never an empty frame */}
      <div className={cn("absolute inset-0 transition-opacity duration-1000", use3D && shown ? "opacity-0" : "opacity-100")}>{fallback}</div>
      {use3D && (
        <div className={cn("absolute inset-0 transition-opacity duration-[1400ms]", shown ? "opacity-100" : "opacity-0")}>
          <Scene active={visible} />
        </div>
      )}
    </div>
  );
}
