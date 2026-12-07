"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, viewportOnce } from "@/lib/motion";

type Tag = "div" | "article" | "li" | "section";

const tags = {
  div: motion.div,
  article: motion.article,
  li: motion.li,
  section: motion.section,
};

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
  const Tag = tags[as];
  const props: HTMLMotionProps<Tag> = reduce
    ? { className }
    : {
        className,
        variants: fadeUp,
        initial: "hidden",
        whileInView: "show",
        viewport: viewportOnce,
        transition: { delay: delay / 1000, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  return <Tag {...props}>{children}</Tag>;
}
