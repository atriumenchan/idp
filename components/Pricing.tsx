"use client";

import Link from "next/link";
import { useState } from "react";
import { PLANS } from "@/lib/content";
import { usdCentsFor, type ValidityYears } from "@/lib/pricing";
import { moneyFromUsdCents, useCurrency } from "./currency";

export default function Pricing() {
  const [years, setYears] = useState<ValidityYears>(1);
  const currency = useCurrency();
  return (
    <>
      <div className="terms" role="group" aria-label="How long the digital file stays available">
        {([1, 2, 3] as const).map((option) => (
          <button key={option} type="button" aria-pressed={years === option} onClick={() => setYears(option)}>
            {option} {option === 1 ? "year" : "years"}
          </button>
        ))}
      </div>
      <p className="note">The year you pick is how long the digital file stays available. It does not change the expiry on your licence. Amounts other than USD use the fixed rate table on this site.</p>
      <div className="plans">
        {PLANS.map((plan, index) => (
          <article key={plan.id} className={`plan${index === 0 ? " plan--main" : ""}`}>
            <h3>{plan.name}</h3>
            <p className="plan__kind">{plan.kind}</p>
            <p className="plan__price">{moneyFromUsdCents(usdCentsFor(plan.delivery, years), currency)}</p>
            <ul className="ticks">
              {plan.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link href={`/apply?delivery=${plan.delivery}&years=${years}`} className={`btn ${index === 0 ? "btn--primary" : "btn--quiet"}`}>
              Continue with this package
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
