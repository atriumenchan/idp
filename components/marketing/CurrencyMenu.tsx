"use client";

import { CURRENCIES } from "@/lib/currencies";
import { useCurrency } from "@/components/marketing/CurrencyProvider";

export function CurrencyMenu() {
  const { currency, setCurrency } = useCurrency();
  return (
    <label className="relative inline-flex">
      <span className="sr-only">Currency</span>
      <select
        value={currency}
        onChange={(event) => setCurrency(event.target.value as (typeof CURRENCIES)[number]["code"])}
        className="h-11 appearance-none rounded-lg border border-[#0E1B2E]/15 bg-white pl-4 pr-9 text-[12px] font-semibold tracking-[0.16em] text-[#0E1B2E]"
      >
        {CURRENCIES.map((item) => (
          <option key={item.code} value={item.code}>
            {item.label}
          </option>
        ))}
      </select>
      <svg viewBox="0 0 12 12" aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-3 w-3 -translate-y-1/2 text-[#0E1B2E]/70">
        <path d="M2.25 4.5 6 8.25 9.75 4.5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </label>
  );
}
