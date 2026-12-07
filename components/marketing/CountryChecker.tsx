"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CountryCode } from "@/components/marketing/CountryCode";
import { COUNTRIES, findCountry, type CountryRecord } from "@/lib/countries";

function withCurrent(list: CountryRecord[], name: string) {
  if (list.some((item) => item.country === name)) return list;
  const current = findCountry(name);
  return current ? [current, ...list] : list;
}

function CountrySelect({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  options: CountryRecord[];
  onChange: (country: string) => void;
}) {
  const selected = options.find((item) => item.country === value);
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-[13px] font-medium leading-none text-[#1c1915]">
        {label}
      </label>
      <div className="relative mt-2.5">
        <div className="pointer-events-none absolute inset-y-0 left-4 right-11 flex items-center">
          {selected ? <CountryCode code={selected.code} /> : <span className="w-7 shrink-0" />}
          <span className="mx-3 h-4 w-px shrink-0 bg-[#1c1915]/15" />
          <span className="truncate text-[15px] leading-none text-[#1c1915]">{selected?.country}</span>
        </div>
        <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className="quiet-value h-[3.25rem] w-full appearance-none rounded-lg border border-[#1c1915]/15 bg-white pl-4 pr-11">
          {options.map((item) => (
            <option key={item.code} value={item.country}>
              {item.country}
            </option>
          ))}
        </select>
        <svg viewBox="0 0 12 12" aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-3 w-3 -translate-y-1/2 text-[#1c1915]/70">
          <path d="M2.25 4.5 6 8.25 9.75 4.5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

export function CountryChecker({
  idPrefix = "country",
  initialLicence,
  initialDestination,
}: {
  idPrefix?: string;
  initialLicence?: string;
  initialDestination?: string;
}) {
  const [query, setQuery] = useState("");
  const [licence, setLicence] = useState(initialLicence && findCountry(initialLicence) ? initialLicence : COUNTRIES[0].country);
  const [destination, setDestination] = useState(
    initialDestination && findCountry(initialDestination) ? initialDestination : COUNTRIES[3].country,
  );
  const [result, setResult] = useState(false);
  const [problem, setProblem] = useState("");

  const options = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return COUNTRIES;
    return COUNTRIES.filter((item) => item.country.toLowerCase().includes(needle) || item.code.toLowerCase().includes(needle));
  }, [query]);

  const licenceRecord = findCountry(licence);
  const destinationRecord = findCountry(destination);

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!licenceRecord || !destinationRecord) {
      setProblem("Choose a licence country and a destination from the list.");
      setResult(false);
      return;
    }
    setProblem("");
    setResult(true);
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div>
        <label htmlFor={`${idPrefix}-search`} className="block text-[13px] font-medium leading-none text-[#1c1915]">
          Search the list
        </label>
        <input
          id={`${idPrefix}-search`}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setResult(false);
          }}
          className="mt-2.5 h-[3.25rem] w-full rounded-lg border border-[#1c1915]/15 px-4 text-[15px]"
          placeholder="France, Japan, AE…"
        />
      </div>
      <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
        <CountrySelect
          id={`${idPrefix}-licence`}
          label="Licence issued in"
          value={licence}
          options={withCurrent(options, licence)}
          onChange={(country) => {
            setLicence(country);
            setResult(false);
          }}
        />
        <CountrySelect
          id={`${idPrefix}-destination`}
          label="Destination"
          value={destination}
          options={withCurrent(options, destination)}
          onChange={(country) => {
            setDestination(country);
            setResult(false);
          }}
        />
      </div>
      {options.length === 0 ? <p className="notice-warn rounded-xl px-3 py-2 text-sm">No country matches that search.</p> : null}
      {problem ? (
        <p role="alert" className="notice-error rounded-xl px-3 py-2 text-sm">
          {problem}
        </p>
      ) : null}
      <button type="submit" className="btn w-full">
        Check this route
      </button>
      {result && licenceRecord && destinationRecord ? (
        <div className="rise rounded-2xl border border-line bg-ivory p-4 text-sm leading-relaxed">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-sand">
            <CountryCode code={destinationRecord.code} />
            {destinationRecord.country}
          </p>
          <p className="mt-2">{destinationRecord.notes}</p>
          <p className="mt-2">
            Where an official document is required, it is an {licenceRecord.officialDocumentName}, issued by{" "}
            {licenceRecord.issuingBody.toLowerCase()}. International Driving Bureau does not issue that document. The issuer link on this demo is a
            placeholder until a source is checked.
          </p>
          {licence === destination ? (
            <p className="notice-info mt-3 rounded-xl px-3 py-2">
              The licence country and the destination are the same. A translation is usually for a trip somewhere else.
            </p>
          ) : null}
          <Link
            href={`/apply?licenceCountry=${encodeURIComponent(licence)}&destination=${encodeURIComponent(destination)}`}
            className="btn mt-3"
          >
            Continue application
          </Link>
        </div>
      ) : null}
    </form>
  );
}
