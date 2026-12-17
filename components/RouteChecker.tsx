"use client";

import Link from "next/link";
import { useState } from "react";
import { COUNTRIES, findCountry } from "@/lib/countries";

export default function RouteChecker() {
  const [from, setFrom] = useState(COUNTRIES[0]?.country ?? "");
  const [to, setTo] = useState(COUNTRIES.find((item) => item.code === "AE")?.country ?? COUNTRIES[0]?.country ?? "");
  const [result, setResult] = useState<string | null>(null);
  const destination = result ? findCountry(result) : undefined;
  const samePlace = Boolean(destination && from === destination.country);

  const select = (label: string, value: string, set: (next: string) => void) => (
    <label>
      <span>{label}</span>
      <select
        value={value}
        onChange={(event) => {
          set(event.target.value);
          setResult(null);
        }}
      >
        {COUNTRIES.map((country) => (
          <option key={country.code} value={country.country}>
            {country.country}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="sign">
      <form
        className="sign__form"
        onSubmit={(event) => {
          event.preventDefault();
          if (!findCountry(from) || !findCountry(to)) return;
          setResult(to);
        }}
      >
        {select("Where was your licence issued?", from, setFrom)}
        <svg className="sign__arrow" viewBox="0 0 48 24" width="48" height="24" aria-hidden="true">
          <path d="M2 12h40M32 3l11 9-11 9" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {select("Where are you going?", to, setTo)}
        <button type="submit" className="btn btn--amber">
          Check this route
        </button>
      </form>
      <div aria-live="polite">
        {destination && (
          <div className="sign__result">
            <h3>
              {destination.country} <span className="tag">{destination.verified ? "Checked" : "Not verified"}</span>
            </h3>
            <p>{destination.notes}</p>
            <p>
              Where an official document is required, it is an International Driving Permit, issued by an authorised issuer in the country that issued the licence. International Driving Bureau does not issue that document.
            </p>
            {samePlace ? <p>The licence country and the destination are the same. A translation is usually for a trip somewhere else.</p> : null}
            <Link
              href={`/apply?licenceCountry=${encodeURIComponent(from)}&destination=${encodeURIComponent(destination.country)}`}
              className="btn btn--amber"
            >
              Continue application
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
