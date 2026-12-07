"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";

let hasNavigated = false;

/** Route transition: fade/lift on client navigations only — never on first load, so LCP isn't delayed. */
export default function Template({ children }: { children: React.ReactNode }) {
  const animate = hasNavigated;
  useEffect(() => { hasNavigated = true; }, []);
  return (
    <motion.div initial={animate ? { opacity: 0, y: 12 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}
