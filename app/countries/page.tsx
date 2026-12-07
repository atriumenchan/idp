import type { Metadata } from "next";
import Link from "next/link";
import { CountryChecker } from "@/components/marketing/CountryChecker";
import { CountryCode } from "@/components/marketing/CountryCode";
import { COUNTRIES } from "@/lib/countries";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Check a destination against the unverified starter list, and see where an official document would come from.",
};

type Props = { searchParams: Promise<{ destination?: string; licenceCountry?: string }> };

export default async function CountriesPage({ searchParams }: Props) {
  const query = await searchParams;
  return (
    <article>
      <header className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-site items-start gap-10 px-5 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="kicker">Country checker</p>
            <h1 className="mt-4 font-serif text-6xl leading-[0.95] text-navy">Destinations</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-mute">
              Pick the country that issued your licence and the place you are visiting. Nothing in this list says the translation is accepted there. Official rules still need a checked source.
            </p>
          </div>
          <div className="border border-line bg-ivory p-6">
            <CountryChecker idPrefix="page" initialDestination={query.destination} initialLicence={query.licenceCountry} />
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-site px-5 py-14">
        <h2 className="font-serif text-4xl text-navy">Directory</h2>
        <ul className="mt-6 border-t border-line">
          {COUNTRIES.map((item) => (
            <li key={item.code} className="border-b border-line">
              <Link
                href={`/countries?destination=${encodeURIComponent(item.country)}`}
                className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-4 hover:bg-white"
              >
                <CountryCode code={item.code} />
                <span className="font-serif text-2xl text-navy">{item.country}</span>
                <span className="text-xs uppercase tracking-[0.14em] text-mute">{item.verified ? "Verified" : "Not verified"}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
