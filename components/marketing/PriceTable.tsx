"use client";

import Link from "next/link";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useCurrency } from "@/components/marketing/CurrencyProvider";
import { convertFromUsdCents, formatMoney } from "@/lib/currencies";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { deliveryLabel, USD_CENTS, VALIDITY_YEARS, type DeliveryType, type ValidityYears } from "@/lib/pricing";

const POINTS: Record<DeliveryType, string[]> = {
  print_digital: [
    "Digital PDF and a printed card posted to your address",
    "The same details in 12 languages",
    "Free resend of the digital file while the order is active",
    "Shipping status updated on the order after it is marked shipped",
  ],
  digital: [
    "Digital PDF after payment is confirmed",
    "The same details in 12 languages",
    "Free resend of the digital file while the order is active",
    "No shipping address required",
  ],
};

export function PriceTable() {
  const { currency } = useCurrency();
  const [years, setYears] = useState<ValidityYears>(1);
  const reduce = useReducedMotion();

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line">
        <p className="max-w-md pb-4 text-sm leading-relaxed text-mute">
          The year you pick is how long the digital file stays available. It does not change the expiry on your licence. Amounts other than USD use the fixed rate table on this site. The server calculates what you pay.
        </p>
        <LayoutGroup>
          <div className="flex" role="tablist" aria-label="How long we keep the file">
            {VALIDITY_YEARS.map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={years === option}
                className={`relative px-4 py-3 text-sm transition-colors ${
                  years === option ? "font-semibold text-navy" : "text-mute hover:text-navy"
                }`}
                onClick={() => setYears(option)}
              >
                {option} {option === 1 ? "year" : "years"}
                {years === option ? (
                  <motion.span
                    layoutId="price-year"
                    className="absolute inset-x-2 bottom-0 h-0.5 bg-navy"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                ) : null}
              </button>
            ))}
          </div>
        </LayoutGroup>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {(["print_digital", "digital"] as DeliveryType[]).map((delivery, index) => {
          const amount = convertFromUsdCents(USD_CENTS[delivery][years], currency);
          const featured = delivery === "print_digital";
          const href = `/apply?delivery=${delivery}&years=${years}`;
          return (
            <motion.article
              key={delivery}
              className={`flex flex-col border px-6 py-9 sm:px-8 ${
                featured ? "border-[#1c1915] bg-[#1c1915] text-[#f3efe6]" : "border-[#1c1915]/15 bg-[#f3efe6] text-[#1c1915]"
              }`}
              variants={fadeUp}
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={viewportOnce}
              transition={{ delay: index * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? undefined : { y: -6 }}
            >
              <p className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${featured ? "text-ivory/60" : "text-teal"}`}>
                {featured ? "File and card" : "File only"}
              </p>
              <h3 className="mt-3 font-serif text-3xl">{deliveryLabel(delivery)}</h3>
              <motion.p
                key={`${delivery}-${amount}-${currency}`}
                className="mt-4 font-serif text-[2.65rem] leading-none tracking-tight"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {formatMoney(amount, currency)}
              </motion.p>
              <ul className={`mt-8 flex-1 space-y-3 text-sm leading-relaxed ${featured ? "text-ivory/80" : "text-mute"}`}>
                {POINTS[delivery].map((point) => (
                  <li key={point} className="grid grid-cols-[12px_1fr] gap-3">
                    <span aria-hidden="true" className={`mt-2 h-1.5 w-1.5 ${featured ? "bg-ivory" : "bg-teal"}`} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href={href} className={`btn w-full ${featured ? "" : "btn-ink"}`}>
                  Continue with this package
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
