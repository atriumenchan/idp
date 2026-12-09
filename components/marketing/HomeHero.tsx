"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import gsap from "gsap";
import { EligibilityForm } from "@/components/marketing/EligibilityForm";
import { easeOut } from "@/lib/motion";

const HEADLINE = ["Get", "your", "international", "driving", "documentation."];
const POINTS = [
  "About 2 minutes to apply",
  "Digital file after payment",
  "Optional printed card",
  "Free resend while the order is active",
];

export function HomeHero() {
  const reduce = useReducedMotion();
  const layer = useRef<HTMLDivElement>(null);

  function move(event: React.MouseEvent<HTMLElement>) {
    if (reduce || !layer.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    gsap.to(layer.current, { x: x * 36, y: y * 24, duration: 1.15, ease: "power3.out", overwrite: "auto" });
  }

  function leave() {
    if (!layer.current) return;
    gsap.to(layer.current, { x: 0, y: 0, duration: 1.1, ease: "power3.out" });
  }

  return (
    <section className="relative -mt-[4.5rem] min-h-[100svh] overflow-hidden bg-navy pt-[4.5rem] text-ivory" onMouseMove={move} onMouseLeave={leave}>
      <div className="absolute inset-0 scale-110" data-zoom>
        <div ref={layer} className="absolute inset-[-4%]">
          <Image
            src="/images/idb/wing.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            quality={90}
            className="object-cover object-[70%_center]"
          />
        </div>
      </div>
      <div className="absolute inset-0 bg-navy/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/25 to-navy/70" />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-site flex-col justify-end px-5 pb-12 pt-28 lg:justify-center lg:pb-20">
        <motion.p
          className="kicker text-[#C9D2FF]"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: easeOut }}
        >
          International driving documentation
        </motion.p>
        <h1 className="display mt-4 max-w-3xl text-ivory">
          {HEADLINE.map((word, index) => (
            <motion.span
              key={word + index}
              className="inline-block pr-[0.28em]"
              initial={reduce ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 + index * 0.09, ease: easeOut }}
            >
              {word}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="mt-5 max-w-lg text-[17px] leading-7 text-ivory/88"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5, ease: easeOut }}
        >
          Your licence, set out for the trip. Apply now, or check a destination first.
        </motion.p>
        <div className="mt-6 flex flex-wrap gap-3">
          <motion.a
            href="#start"
            className="btn rounded-full"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6, ease: easeOut }}
            whileHover={reduce ? undefined : { y: -2 }}
          >
            Apply now
          </motion.a>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.72, ease: easeOut }}
          >
            <Link href="/countries" className="btn btn-ghost rounded-full">
              Check eligibility
            </Link>
          </motion.div>
        </div>
        <motion.div
          id="start"
          className="mt-2 max-w-xl"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: easeOut }}
        >
          <EligibilityForm showPoints={false} />
        </motion.div>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm leading-6 text-ivory/75">
          {POINTS.map((item, index) => (
            <motion.li
              key={item}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.82 + index * 0.1, ease: easeOut }}
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
