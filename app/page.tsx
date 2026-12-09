import Image from "next/image";
import Link from "next/link";
import { ChapterScroll } from "@/components/marketing/ChapterScroll";
import { CountryChecker } from "@/components/marketing/CountryChecker";
import { CountryCode } from "@/components/marketing/CountryCode";
import { EligibilityForm } from "@/components/marketing/EligibilityForm";
import { FaqList } from "@/components/marketing/FaqList";
import { FilmRow } from "@/components/marketing/FilmRow";
import { PriceTable } from "@/components/marketing/PriceTable";
import { FEATURES, LANGUAGES } from "@/lib/copy";
import { COUNTRIES, POPULAR_DESTINATIONS } from "@/lib/countries";

const BENEFITS = [
  { title: "Short application", body: "Name, licence details, and three files. Most people finish in about two minutes." },
  { title: "Twelve languages", body: "The same details, set out so someone who does not read the original language can follow them." },
  { title: "Digital file", body: "After payment is confirmed, we generate the PDF and email a download link." },
  { title: "Free resend", body: "While the order is active, we email the digital file again at no charge." },
];

const ASSURANCE = [
  { title: "Refund rule", body: "A refund is available before the file is downloaded, or within 14 days of payment if it has not been downloaded." },
  { title: "Printed orders", body: "A printed order can be refunded before the card is marked shipped, if the file has not been downloaded." },
  { title: "Free resend", body: "Lost the email? While the order is active, another copy of the digital file is free." },
  { title: "Private files", body: "Uploads stay in private storage and open only through a signed link." },
];

export default function HomePage() {
  const popular = POPULAR_DESTINATIONS.map((name) => COUNTRIES.find((item) => item.country === name)).filter((item) => item != null);

  return (
    <div className="bg-[#F4F6FB] text-[#0E1B2E]">
      <section className="shell grid gap-8 pb-8 pt-10 lg:grid-cols-12 lg:items-end lg:pt-14">
        <div className="lg:col-span-8">
          <p className="text-[13px] text-[#4C57E8]">International driving documentation</p>
          <h1 className="mt-4 max-w-[12em] font-serif text-[clamp(2.7rem,4.4vw,4.5rem)] font-normal leading-[0.96] tracking-[-0.03em]">
            Get your international driving documentation.
          </h1>
        </div>
        <div className="flex flex-col justify-end lg:col-span-4 lg:pb-1">
          <p className="max-w-sm text-[17px] leading-8 text-[#3E4E63]">
            Your licence, set out for the trip. Apply now, or check a destination first.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#start" className="btn rounded-full">Apply now</a>
            <Link href="/countries" className="btn btn-line rounded-full">Check eligibility</Link>
          </div>
        </div>
      </section>

      <FilmRow />

      <section id="start" className="border-y border-[#0E1B2E]/10 bg-[#F4F6FB]">
        <div className="shell py-8 lg:py-10">
          <EligibilityForm />
        </div>
      </section>

      <section className="shell py-16 lg:py-24">
        <ol className="divide-y divide-[#0E1B2E]/10 border-y border-[#0E1B2E]/10">
          {BENEFITS.map((item, index) => (
            <li key={item.title} className="grid gap-3 py-7 md:grid-cols-12 md:items-baseline">
              <span className="font-serif text-2xl text-[#4C57E8] md:col-span-1">0{index + 1}</span>
              <h2 className="font-serif text-3xl md:col-span-4">{item.title}</h2>
              <p className="text-[15px] leading-7 text-[#5A6A80] md:col-span-7">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <ChapterScroll />

      <section className="pb-16 lg:pb-24">
        <div className="shell grid gap-4 lg:grid-cols-2 lg:gap-5">
        <div className="relative min-h-[420px] overflow-hidden rounded-[1.25rem] lg:min-h-[640px]">
          <Image src="/images/idb/car.jpg" alt="An orange car parked along a street" fill sizes="(min-width: 1024px) 620px, 100vw" quality={90} className="object-cover" />
        </div>
        <div className="flex flex-col justify-center rounded-[1.25rem] bg-[#0E1B2E] px-7 py-12 text-[#F4F6FB] lg:px-12 lg:py-16">
          <p className="text-[13px] text-[#C9D2FF]">The service</p>
          <h2 className="mt-3 max-w-md font-serif text-[clamp(2rem,3vw,3rem)] leading-tight">International travel made simple.</h2>
          <ul className="mt-8 max-w-lg space-y-5">
            {FEATURES.slice(0, 4).map((feature) => (
              <li key={feature.title}>
                <h3 className="text-[15px] font-semibold">{feature.title}</h3>
                <p className="mt-1 text-sm leading-6 text-[#F4F6FB]/75">{feature.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-lg text-sm leading-6 text-[#F4F6FB]/65">Languages on the file: {LANGUAGES.join(", ")}.</p>
        </div>
        </div>
      </section>

      <section className="shell py-16 lg:py-24">
        <p className="text-[13px] text-[#5A6A80]">Before you pay</p>
        <h2 className="mt-3 max-w-3xl font-serif text-[clamp(2.2rem,4vw,4rem)] leading-[1.05]">Travel with the facts in writing.</h2>
        <div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {ASSURANCE.map((item) => (
            <article key={item.title} className="border-t border-[#0E1B2E]/15 pt-4">
              <h3 className="font-serif text-2xl">{item.title}</h3>
              <p className="mt-2 max-w-md text-[15px] leading-7 text-[#5A6A80]">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="pricing" className="border-t border-[#0E1B2E]/10 py-16 lg:py-24">
        <div className="shell">
          <p className="text-[13px] text-[#4C57E8]">Pricing</p>
          <h2 className="mt-3 max-w-3xl font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-tight">Print + digital, or digital only.</h2>
          <p className="mt-4 max-w-xl text-[17px] leading-8 text-[#5A6A80]">
            Choose 1, 2, or 3 years. That is how long the digital file stays available. It does not change the expiry on your licence.
          </p>
          <div className="mt-10">
            <PriceTable />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="shell grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="text-[13px] text-[#4C57E8]">What you receive</p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3vw,3rem)] leading-tight">A file, and a card if you ask for one.</h2>
          <p className="mt-4 max-w-md text-[15px] leading-7 text-[#5A6A80]">
            The PDF lists the name, dates, class, and licence number you enter. English, French, and Spanish sit on the particulars page. Each other language has its own page. A printed card carries the same translation to the address on the order.
          </p>
          <div className="relative mt-8 h-[26rem]">
            <div className="absolute left-0 top-0 h-72 w-[72%] overflow-hidden rounded-[1.1rem]">
              <Image src="/images/idb/drivers-view.jpg" alt="A driver at the wheel at dusk" fill sizes="40vw" quality={90} className="object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 h-56 w-[48%] overflow-hidden rounded-[1.1rem] shadow-[0_18px_40px_rgba(10,18,32,0.16)]">
              <Image src="/images/idb/lake-road.jpg" alt="Boats on a mountain lake" fill sizes="30vw" quality={90} className="object-cover" />
            </div>
          </div>
        </div>
        <div className="bg-[#F4F6FB] px-7 py-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4C57E8]">Driving licence translation</p>
          <dl className="mt-6">
            {[
              ["Name", "As printed on your licence"],
              ["Date of birth", "As printed on your licence"],
              ["Number", "Copied, not issued by us"],
              ["Class", "Copied from the original"],
              ["Expiry", "The date already on the licence"],
            ].map(([label, value]) => (
              <div key={label} className="grid gap-1 border-b border-[#0E1B2E]/10 py-3 sm:grid-cols-2">
                <dt className="text-sm text-[#5A6A80]">{label}</dt>
                <dd className="text-sm font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        </div>
      </section>

      <section className="shell grid gap-14 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="text-[13px] text-[#4C57E8]">Destinations</p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3vw,3rem)] leading-tight">Check a country before you apply.</h2>
          <p className="mt-4 max-w-md text-[15px] leading-7 text-[#5A6A80]">
            These notes are not a statement that the translation is accepted there. Each record still needs an official source. Where a destination asks for an official document, that document comes from an authorised issuer in the country that issued your licence.
          </p>
          <ul className="mt-8">
            {popular.map((item) => (
              <li key={item.code} className="border-b border-[#0E1B2E]/10">
                <Link href={`/countries?destination=${encodeURIComponent(item.country)}`} className="flex items-center justify-between gap-6 py-3.5">
                  <span className="flex items-center gap-3 font-serif text-2xl">
                    <CountryCode code={item.code} />
                    {item.country}
                  </span>
                  <span className="text-xs uppercase tracking-[0.14em] text-[#5A6A80]">Not verified</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="self-start border border-[#0E1B2E]/10 bg-white p-6 lg:p-7">
          <CountryChecker idPrefix="home" />
        </div>
      </section>

      <section className="relative flex min-h-[78vh] items-end">
        <Image src="/images/idb/terminal.jpg" alt="" fill sizes="100vw" quality={90} className="object-cover object-[center_40%]" />
        <div className="absolute inset-0 bg-[#0E1B2E]/45" />
        <div className="shell relative py-16 text-[#F4F6FB] lg:py-24">
          <p className="text-[13px] text-[#F4F6FB]/80">Already travelling</p>
          <h2 className="mt-3 max-w-xl font-serif text-[clamp(2.4rem,4vw,4.2rem)] leading-[1.02]">Apply from wherever you are.</h2>
          <p className="mt-4 max-w-lg text-[17px] leading-8 text-[#F4F6FB]/85">
            The digital file is emailed after payment is confirmed. A printed card is posted only to the address you enter, and this site does not promise a delivery day.
          </p>
          <Link href="/apply" className="btn mt-8 rounded-full">Start my application</Link>
        </div>
      </section>

      <section className="shell py-16 lg:py-24">
        <div className="max-w-3xl">
        <p className="text-[13px] text-[#4C57E8]">FAQs</p>
        <h2 className="mt-3 font-serif text-[clamp(2rem,3vw,3rem)]">Questions before you pay.</h2>
        <div className="mt-8">
          <FaqList limit={8} />
        </div>
        <Link href="/faq" className="mt-6 inline-flex text-sm font-medium text-[#4C57E8]">All questions</Link>
        </div>
      </section>

      <section className="border-t border-[#0E1B2E]/10">
        <div className="shell flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-[clamp(2rem,3vw,3.2rem)] leading-tight">Ready for your next journey?</h2>
            <p className="mt-4 max-w-lg text-[17px] leading-8 text-[#5A6A80]">
              Get the licence details translated before you travel, and confirm what the destination asks for.
            </p>
          </div>
          <Link href="/apply" className="btn rounded-full">Start my application</Link>
        </div>
      </section>
    </div>
  );
}
