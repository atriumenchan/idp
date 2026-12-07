"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { CurrencyMenu } from "@/components/marketing/CurrencyMenu";
import { LogoMark } from "@/components/marketing/Logo";

const LINKS = [
  ["How it works", "/how-it-works"],
  ["Pricing", "/pricing"],
  ["Country checker", "/countries"],
  ["FAQs", "/faq"],
  ["Contact", "/contact"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const reduce = useReducedMotion();
  const overlay = false && path === "/" && !scrolled && !open;

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        overlay ? "border-b border-transparent bg-transparent" : "border-b border-[#1c1915]/10 bg-[#f3efe6]/90 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-site items-center justify-between gap-6 px-5">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <LogoMark light={overlay} />
          <span className="leading-none">
            <span className={`block text-[10px] font-semibold uppercase tracking-[0.14em] ${overlay ? "text-ivory/70" : "text-mute"}`}>
              International
            </span>
            <span className={`mt-1 block font-serif text-[1.05rem] leading-none ${overlay ? "text-ivory" : "text-navy"}`}>Driving Bureau</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map(([label, href]) => {
            const active = path === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 text-[13px] transition-colors ${
                  overlay ? "text-ivory/80 hover:text-ivory" : active ? "text-navy" : "text-ink/70 hover:text-navy"
                }`}
              >
                {label}
                <motion.span
                  className="absolute inset-x-0 -bottom-0.5 h-px bg-teal"
                  initial={false}
                  animate={{ scaleX: active ? 1 : 0, originX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                />
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/order/lookup" className={`hidden text-[13px] xl:inline ${overlay ? "text-ivory/80 hover:text-ivory" : "text-ink/70 hover:text-navy"}`}>
            Check an order
          </Link>
          <CurrencyMenu />
          <Link href="/apply" className="btn hidden lg:inline-flex">
            Get started
          </Link>
          <button
            type="button"
            className={`grid h-10 w-10 place-items-center border lg:hidden ${overlay ? "border-ivory/40" : "border-line"}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="flex flex-col gap-1.5">
              <motion.span className={`block h-px w-4 ${overlay ? "bg-ivory" : "bg-navy"}`} animate={open ? { y: 3.5, rotate: 45 } : { y: 0, rotate: 0 }} />
              <motion.span className={`block h-px w-4 ${overlay ? "bg-ivory" : "bg-navy"}`} animate={open ? { y: -3.5, rotate: -45 } : { y: 0, rotate: 0 }} />
            </span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            className="overflow-hidden border-t border-line bg-white lg:hidden"
            aria-label="Mobile"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mx-auto flex max-w-site flex-col gap-1 px-5 py-6">
              {LINKS.map(([label, href], index) => (
                <motion.div
                  key={href}
                  initial={reduce ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index, duration: 0.25 }}
                >
                  <Link href={href} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-base text-navy">
                    {label}
                  </Link>
                </motion.div>
              ))}
              <Link href="/order/lookup" onClick={() => setOpen(false)} className="border-b border-line py-3 text-base text-navy">
                Check an order
              </Link>
              <Link href="/apply" className="btn mt-4" onClick={() => setOpen(false)}>
                Get started
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
