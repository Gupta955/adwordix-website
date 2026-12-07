"use client";
import { useEffect, useState } from "react";
import { useMediaQuery, useReducedMotion } from "./useMediaQuery";

/**
 * Decides whether a full WebGL scene should render.
 * Falls back to lightweight CSS visuals on small screens, low-power devices,
 * reduced-motion preference, Save-Data, or missing WebGL support.
 */
export function useCanRender3D() {
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const reduced = useReducedMotion();
  const [capable, setCapable] = useState<boolean | null>(null);

  useEffect(() => {
    let ok = true;
    try {
      const c = document.createElement("canvas");
      ok = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch { ok = false; }
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    if (nav.connection?.saveData) ok = false;
    if ((nav.hardwareConcurrency || 8) < 4) ok = false;
    if (nav.deviceMemory && nav.deviceMemory < 4) ok = false;
    setCapable(ok);
  }, []);

  if (capable === null) return { ready: false, full: false, reduced };
  return { ready: true, full: capable && isDesktop && !reduced, reduced };
}
