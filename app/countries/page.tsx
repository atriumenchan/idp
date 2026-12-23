import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import RouteChecker from "@/components/RouteChecker";
import { COUNTRIES } from "@/lib/countries";

export const metadata: Metadata = { title: "Destinations" };

export default function Page() {
  return (
    <>
      <PageHead title="Destinations" lead="Check where your International Driving Permit is recognised. Valid in 120+ countries with your domestic licence." />
      <section className="section">
        <div className="wrap">
          <RouteChecker />
          <h2 className="gap">Directory</h2>
          <ul className="countries">
            {COUNTRIES.map((country) => (
              <li key={country.code}>
                <span className="countries__code">{country.code}</span>
                <span>{country.country}</span>
                <span className="tag">{country.verified ? "Checked" : "Not verified"}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
