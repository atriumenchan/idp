"use client";

import Link from "next/link";
import { useState } from "react";
import { CURRENCIES, setCurrency, useCurrency } from "./currency";
import Logo from "./Logo";
import type { CurrencyCode } from "@/lib/currencies";

const NAV = [
  ["/how-it-works", "How it works"],
  ["/pricing", "Pricing"],
  ["/countries", "Country checker"],
  ["/faq", "FAQs"],
  ["/contact", "Contact"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const currency = useCurrency();
  return (
    <header className="header">
      <div className="wrap header__bar">
        <Logo />
        <nav aria-label="Primary" className="header__nav" data-open={open}>
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
        <label className="currency">
          <span className="sr">Currency</span>
          <select value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
            {CURRENCIES.map((item) => (
              <option key={item.code} value={item.code}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <Link href="/apply" className="btn btn--primary header__cta">
          Get started
        </Link>
        <button type="button" className="header__menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
