"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CountryCode } from "@/components/marketing/CountryCode";
import { COUNTRIES, findCountry, type CountryRecord } from "@/lib/countries";

const POINTS = [
  "About 2 minutes to apply",
  "Digital file after payment",
  "Optional printed card",
  "Free resend while the order is active",
];

function CountryField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (country: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const selected = findCountry(value);
  const options = useMemo(() => {
    const needle = value.trim().toLowerCase();
    if (!needle) return COUNTRIES;
    return COUNTRIES.filter(
      (item) => item.country.toLowerCase().includes(needle) || item.code.toLowerCase().includes(needle),
    );
  }, [value]);

  function choose(item: CountryRecord) {
    onChange(item.country);
    setOpen(false);
  }

  return (
    <div className="relative min-w-0" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <label htmlFor={id} className="block text-[12px] font-medium leading-none tracking-[0.01em] text-[#0E1B2E]">
        {label}
      </label>
      <div className="relative mt-2">
        {selected ? (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
            <CountryCode code={selected.code} />
          </span>
        ) : null}
        <input
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          autoComplete="off"
          placeholder="Country name"
          value={value}
          className={`h-[3.25rem] w-full rounded-xl border bg-white pr-10 text-[15px] text-[#0E1B2E] transition ${
            selected ? "pl-[3.25rem]" : "pl-4"
          } ${open || selected ? "border-[#4C57E8]" : "border-[#D5DEEA]"}`}
          onChange={(event) => {
            onChange(event.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setOpen(true);
              setActive((index) => Math.min(index + 1, Math.max(options.length - 1, 0)));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((index) => Math.max(index - 1, 0));
            } else if (event.key === "Escape") {
              setOpen(false);
            } else if (event.key === "Enter" && open && options[active]) {
              event.preventDefault();
              choose(options[active]);
            }
          }}
        />
        <svg viewBox="0 0 12 12" aria-hidden="true" className={`pointer-events-none absolute right-3.5 top-1/2 h-3 w-3 -translate-y-1/2 text-[#0E1B2E]/55 transition ${open ? "rotate-180" : ""}`}>
          <path d="M2.25 4.5 6 8.25 9.75 4.5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.ul
            id={`${id}-list`}
            role="listbox"
            className="absolute z-30 mt-2 max-h-64 w-full overflow-auto rounded-xl border border-[#D5DEEA] bg-white py-1.5 text-[#0E1B2E] shadow-[0_18px_40px_-24px_rgba(10,18,32,0.45)]"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            {options.length === 0 ? (
              <li className="px-4 py-3 text-sm text-[#5A6A80]">No country matches that.</li>
            ) : (
              options.map((item, index) => {
                const chosen = value === item.country;
                return (
                  <li key={item.code} role="option" aria-selected={chosen}>
                    <button
                      type="button"
                      className={`flex w-full items-center gap-3 px-3.5 py-2.5 text-left text-[15px] ${
                        index === active || chosen ? "bg-[#EEF0FF]" : "hover:bg-[#F4F6FB]"
                      }`}
                      onMouseDown={(event) => event.preventDefault()}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => choose(item)}
                    >
                      <CountryCode code={item.code} />
                      <span className="min-w-0 flex-1 truncate">{item.country}</span>
                    </button>
                  </li>
                );
              })
            )}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function EligibilityForm({ showPoints = true }: { showPoints?: boolean }) {
  const router = useRouter();
  const [licence, setLicence] = useState("");
  const [destination, setDestination] = useState("");
  const [error, setError] = useState("");

  function resolve(value: string) {
    const exact = findCountry(value.trim());
    if (exact) return exact;
    const matches = COUNTRIES.filter((item) => item.country.toLowerCase().includes(value.trim().toLowerCase()));
    return matches.length === 1 ? matches[0] : undefined;
  }

  function start(event: React.FormEvent) {
    event.preventDefault();
    const from = resolve(licence);
    const to = resolve(destination);
    if (!from || !to) {
      setError("Choose both countries from the list.");
      return;
    }
    router.push(`/apply?licenceCountry=${encodeURIComponent(from.country)}&destination=${encodeURIComponent(to.country)}`);
  }

  return (
    <form onSubmit={start} className="text-[#0E1B2E]">
      <div className="rounded-2xl border border-[#D5DEEA] bg-white px-4 py-4 shadow-[0_18px_40px_-32px_rgba(10,18,32,0.55)] sm:px-5 sm:py-5">
        <div className="grid items-end gap-3 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_11.5rem] lg:gap-4">
          <CountryField id="issued" label="Where was your licence issued?" value={licence} onChange={setLicence} />
          <CountryField id="going" label="Where are you going?" value={destination} onChange={setDestination} />
          <button
            type="submit"
            className="inline-flex h-[3.25rem] w-full items-center justify-center gap-2 rounded-xl bg-[#4C57E8] px-5 text-[15px] font-semibold text-[#F7F8FC] transition hover:bg-[#3B45D4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#4C57E8] active:bg-[#343DBF] md:col-span-2 md:w-44 md:justify-self-end lg:col-span-1 lg:w-full"
          >
            Apply now
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <AnimatePresence mode="wait">
          {error ? (
            <motion.p
              key="err"
              role="alert"
              className="notice-error mt-3 px-3 py-2 text-sm"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {error}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
      {showPoints ? (
        <ul className="mt-4 grid grid-cols-1 gap-y-2.5 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
          {POINTS.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-[13px] leading-5 text-[#3E4E63]">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4C57E8]" />
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </form>
  );
}
