"use client";

import { motion, useReducedMotion } from "motion/react";
import { viewportOnce } from "@/lib/motion";

export function ProcessLine() {
  const reduce = useReducedMotion();
  return (
    <svg className="pointer-events-none absolute left-5 top-4 h-[calc(100%-2rem)] w-8" viewBox="0 0 32 400" preserveAspectRatio="none" aria-hidden="true">
      <motion.path
        d="M16 8 C16 80, 16 140, 16 200 C16 270, 16 330, 16 392"
        fill="none"
        stroke="#0A1220"
        strokeOpacity="0.18"
        strokeWidth="1.5"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
