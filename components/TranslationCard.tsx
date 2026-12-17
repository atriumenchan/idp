"use client";

import { useState } from "react";
import { LANGUAGES } from "@/lib/content";

export default function TranslationCard() {
  const [index, setIndex] = useState(1);
  const language = LANGUAGES[index];
  const rows: [string, string][] = [
    [language.name_, "Alex Sample"],
    [language.dob, "14 05 1990"],
    [language.number, "SAMPLE-000000"],
    [language.cls, "B"],
    [language.expiry, "30 06 2030"],
  ];
  return (
    <div className="preview">
      <figure className="doc">
        <span className="doc__watermark" aria-hidden="true">
          Sample
        </span>
        <div className="doc__top">
          <span className="doc__lang">{language.name}</span>
          <span className="doc__code">{language.code.toUpperCase()}</span>
        </div>
        <p className="doc__title" lang={language.code} dir={language.code === "ar" ? "rtl" : "ltr"} key={language.code}>
          {language.title}
        </p>
        <dl className="doc__rows" dir={language.code === "ar" ? "rtl" : "ltr"}>
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt lang={language.code}>{label}</dt>
              <dd dir="ltr">{value}</dd>
            </div>
          ))}
        </dl>
        <figcaption>Sample preview. A translation of a licence you already hold, not an official document.</figcaption>
      </figure>
      <div className="langs" role="group" aria-label="Preview language">
        {LANGUAGES.map((item, itemIndex) => (
          <button key={item.code} type="button" aria-pressed={itemIndex === index} onClick={() => setIndex(itemIndex)}>
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
