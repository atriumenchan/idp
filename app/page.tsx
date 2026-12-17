import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/Faq";
import Pricing from "@/components/Pricing";
import RouteChecker from "@/components/RouteChecker";
import TranslationCard from "@/components/TranslationCard";
import { BEFORE_PAY, FACTS, LANGUAGES, SERVICE, STEPS } from "@/lib/content";
import { findCountry, POPULAR_DESTINATIONS } from "@/lib/countries";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div>
            <h1>Get your licence translated.</h1>
            <p className="lead">Your licence, set out for the trip. Apply now, or check a destination first.</p>
            <div className="actions">
              <Link href="/apply" className="btn btn--primary">
                Apply now
              </Link>
              <a href="#route" className="btn btn--quiet">
                Check a destination
              </a>
            </div>
            <p className="disclaimer">
              A private translation service. It is not an International Driving Permit and does not give you the right to drive. <Link href="/legal-disclaimer">Read the legal disclaimer</Link>.
            </p>
          </div>
          <TranslationCard />
        </div>
      </section>

      <section id="route" className="route">
        <div className="wrap">
          <RouteChecker />
          <dl className="facts">
            {FACTS.map(([title, detail]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2>Three steps. Then the file.</h2>
            <Link href="/how-it-works">Read the full steps</Link>
          </div>
          <ol className="road">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <span className="road__stop">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap split">
          <figure className="photo">
            <Image src="/photos/desert.jpg" alt="An empty highway curving through red desert cliffs" fill sizes="(max-width: 60rem) 100vw, 40vw" />
          </figure>
          <div>
            <h2>International travel made simple.</h2>
            <div className="features">
              {SERVICE.map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
            <ul className="chips" aria-label="Languages on the file">
              {LANGUAGES.map((language) => (
                <li key={language.code}>{language.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split--even">
          <div>
            <h2>A file, and a card if you ask for one.</h2>
            <p className="lead">The PDF lists the name, dates, class, and licence number you enter. English, French, and Spanish sit on the particulars page. Each other language has its own page. A printed card carries the same translation to the address on the order.</p>
          </div>
          <div className="particulars">
            <p className="particulars__title">Driving licence translation</p>
            <dl>
              {[
                ["Name", "As printed on your licence"],
                ["Date of birth", "As printed on your licence"],
                ["Number", "Copied, not issued by us"],
                ["Class", "Copied from the original"],
                ["Expiry", "The date already on the licence"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section section--tint" id="pricing">
        <div className="wrap">
          <h2>Print + digital, or digital only.</h2>
          <p className="lead">Choose 1, 2, or 3 years. That is how long the digital file stays available. It does not change the expiry on your licence.</p>
          <Pricing />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Travel with the facts in writing.</h2>
          <div className="rules">
            {BEFORE_PAY.map((rule) => (
              <div key={rule.title}>
                <h3>{rule.title}</h3>
                <p>{rule.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="head">
            <h2>Check a country before you apply.</h2>
            <Link href="/countries">Search the list</Link>
          </div>
          <p className="lead">These notes are not a statement that the translation is accepted there. Each record still needs an official source. Where a destination asks for an official document, that document comes from an authorised issuer in the country that issued your licence.</p>
          <ul className="countries">
            {POPULAR_DESTINATIONS.map((name) => {
              const country = findCountry(name);
              if (!country) return null;
              return (
                <li key={country.code}>
                  <span className="countries__code">{country.code}</span>
                  <span>{country.country}</span>
                  <span className="tag">{country.verified ? "Checked" : "Not verified"}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="banner">
        <Image src="/photos/valley.jpg" alt="A road running straight into a green mountain valley" fill sizes="100vw" />
        <div className="wrap">
          <div className="banner__card">
            <h2>Apply from wherever you are.</h2>
            <p>The digital file is emailed after payment is confirmed. A printed card is posted only to the address you enter, and this site does not promise a delivery day.</p>
            <Link href="/apply" className="btn btn--primary">
              Start my application
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split--faq">
          <div>
            <h2>Questions before you pay.</h2>
            <Link href="/faq">All questions</Link>
          </div>
          <Faq limit={8} />
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <h2>Ready for your next journey?</h2>
          <p>Get the licence details translated before you travel, and confirm what the destination asks for.</p>
          <Link href="/apply" className="btn btn--amber">
            Start my application
          </Link>
        </div>
      </section>
    </>
  );
}
