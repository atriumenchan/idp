"use client";

import Link from "next/link";
import { useState } from "react";
import { PLANS } from "@/lib/content";
import { RUSH_USD_CENTS, usdCentsFor, type ValidityYears } from "@/lib/pricing";
import { moneyFromUsdCents, useCurrency } from "./currency";

export default function Pricing() {
  const [years, setYears] = useState<ValidityYears>(1);
  const currency = useCurrency();
  return (
    <>
      <div className="terms" role="group" aria-label="IDP access period">
        {([1, 2, 3] as const).map((option) => (
          <button key={option} type="button" aria-pressed={years === option} onClick={() => setYears(option)}>
            {option} {option === 1 ? "year" : "years"}
          </button>
        ))}
      </div>
      <p className="note">12 month IDP validity. Digital delivery only for now. Choose how long your digital IDP stays on file. Amounts other than USD use the fixed rate table on this site.</p>
      <div className="plans">
        {PLANS.map((plan) => (
          <article key={plan.id} className="plan plan--main">
            <h3>{plan.name}</h3>
            <p className="plan__kind">{plan.kind}</p>
            <p className="plan__price">{moneyFromUsdCents(usdCentsFor(plan.delivery, years), currency)}</p>
            <ul className="ticks">
              {plan.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
              <li>Need it in under 3 minutes? Add {moneyFromUsdCents(RUSH_USD_CENTS, currency)} at checkout</li>
            </ul>
            <Link href={`/apply?delivery=digital&years=${years}`} className="btn btn--primary">
              Start my application
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
