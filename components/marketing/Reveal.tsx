"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, viewportOnce } from "@/lib/motion";

type Tag = "div" | "article" | "li" | "section";

export function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
}) {
  const reduce = useReducedMotion();
  const props = reduce
    ? { className }
    : {
        className,
        variants: fadeUp,
        initial: "hidden" as const,
        whileInView: "show" as const,
        viewport: viewportOnce,
        transition: { delay: delay / 1000, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  if (as === "article") return <motion.article {...props}>{children}</motion.article>;
  if (as === "li") return <motion.li {...props}>{children}</motion.li>;
  if (as === "section") return <motion.section {...props}>{children}</motion.section>;
  return <motion.div {...props}>{children}</motion.div>;
}
