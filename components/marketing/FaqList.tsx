"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { FAQS } from "@/lib/copy";

export function FaqList({ limit }: { limit?: number }) {
  const items = typeof limit === "number" ? FAQS.slice(0, limit) : FAQS;
  const [open, setOpen] = useState<string | null>(null);
  const reduce = useReducedMotion();

  return (
    <div className="border-t border-navy/15">
      {items.map((item, index) => {
        const expanded = open === item.q;
        return (
          <div key={item.q} className="border-b border-navy/15">
            <button
              type="button"
              className="flex w-full items-start justify-between gap-6 py-4 text-left transition hover:text-teal"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : item.q)}
            >
              <span className="flex gap-4">
                <span className="mt-1 hidden font-serif text-sm text-mute sm:block">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-[15px] font-medium leading-snug text-navy">{item.q}</span>
              </span>
              <motion.span
                className="mt-1.5 shrink-0 text-xl leading-none text-teal"
                aria-hidden="true"
                animate={{ rotate: expanded ? 45 : 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {expanded ? (
                <motion.div
                  key="panel"
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-5 pl-0 text-[15px] leading-7 text-mute sm:pl-10">{item.a}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
