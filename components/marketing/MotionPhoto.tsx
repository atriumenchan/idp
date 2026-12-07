"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { viewportOnce } from "@/lib/motion";

const MASKS: Record<string, string> = {
  arch: "rounded-[3rem_3rem_1.25rem_1.25rem]",
  blob: "rounded-[42%_58%_48%_52%/52%_42%_58%_48%]",
  shell: "rounded-[2.5rem_8rem_2.5rem_6rem]",
  leaf: "rounded-[70%_30%_70%_30%/30%_70%_30%_70%]",
  pill: "rounded-[6rem]",
  scoop: "rounded-[1.5rem_1.5rem_6rem_1.5rem]",
};

export function MotionPhoto({
  src,
  alt,
  sizes,
  className = "",
  imageClass = "object-cover",
  priority = false,
  kenBurns = false,
  mask = "arch",
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imageClass?: string;
  priority?: boolean;
  kenBurns?: boolean;
  mask?: keyof typeof MASKS | "none";
}) {
  const reduce = useReducedMotion();
  const shape = mask === "none" ? "" : MASKS[mask];

  return (
    <motion.div
      className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden ${shape} ${className}`}
      initial={reduce ? false : { clipPath: "inset(12% 12% 12% 12% round 40px)", opacity: 0.65 }}
      whileInView={reduce ? undefined : { clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1 }}
      viewport={viewportOnce}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute inset-0"
        animate={kenBurns && !reduce ? { scale: [1, 1.05, 1] } : undefined}
        transition={kenBurns && !reduce ? { duration: 22, repeat: Infinity, ease: "easeInOut" } : undefined}
        whileHover={reduce ? undefined : { scale: 1.05 }}
      >
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={imageClass} />
      </motion.div>
    </motion.div>
  );
}
