"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CountryCode } from "@/components/marketing/CountryCode";
import { COUNTRIES, findCountry, type CountryRecord } from "@/lib/countries";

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
    <div className="relative min-w-0 flex-1">
      <label htmlFor={id} className="text-[13px] font-medium text-navy">
        {label}
      </label>
      <input
        id={id}
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        autoComplete="off"
        placeholder="Country name"
        value={value}
        className="mt-1.5 h-12 w-full bg-white px-3 text-[15px]"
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
      <AnimatePresence>
        {open ? (
          <motion.ul
            id={`${id}-list`}
            role="listbox"
            className="absolute z-30 mt-1 max-h-60 w-full overflow-auto border border-line bg-white py-1 text-ink shadow-lift"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {options.length === 0 ? (
              <li className="px-4 py-3 text-sm text-mute">No country matches that.</li>
            ) : (
              options.map((item, index) => (
                <li key={item.code} role="option" aria-selected={value === item.country}>
                  <button
                    type="button"
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left text-[15px] ${index === active ? "bg-ivory" : ""}`}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => choose(item)}
                  >
                    <CountryCode code={item.code} />
                    <span>{item.country}</span>
                  </button>
                </li>
              ))
            )}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function EligibilityForm() {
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
    <form onSubmit={start} className="mt-6 rounded-[1.75rem] bg-white p-5 text-ink shadow-lift sm:p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <CountryField id="issued" label="Where was your licence issued?" value={licence} onChange={setLicence} />
        <CountryField id="going" label="Where are you going?" value={destination} onChange={setDestination} />
      </div>
      <button type="submit" className="btn mt-3">
        Apply now
      </button>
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
        ) : (
          <motion.p key="hint" className="mt-3 text-sm text-mute" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            About 2 minutes to complete the form.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
