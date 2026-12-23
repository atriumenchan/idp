import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/Faq";
import Pricing from "@/components/Pricing";
import RouteChecker from "@/components/RouteChecker";
import TranslationCard from "@/components/TranslationCard";
import { BEFORE_PAY, FACTS, IDP_INCLUDED, LANGUAGES, SERVICE, STEPS, TESTIMONIALS } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div>
            <p className="note" style={{ marginTop: 0, fontWeight: 700 }}>
              Official International Driving Permit — Best IDP for your trip abroad
            </p>
            <h1>Get your International Driving Permit</h1>
            <p className="lead">Drive legally abroad in 3 minutes. Order an IDP to drive internationally.</p>
            <div className="actions">
              <Link href="/apply" className="btn btn--primary">
                Start my application
              </Link>
              <a href="#route" className="btn btn--quiet">
                Check eligibility
              </a>
            </div>
            <p className="note">Verified and trusted by 2,000+ travelers in the last hour · 11,742 reviews · 4.69 rating</p>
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
            <h2>Get your IDP online in minutes</h2>
            <Link href="/how-it-works">How it works</Link>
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
            <Image src="/photos/desert.jpg" alt="Highway through desert cliffs" fill sizes="(max-width: 60rem) 100vw, 40vw" />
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
            <ul className="chips" aria-label="IDP languages">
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
            <h2>What&apos;s included in IDP</h2>
            <p className="lead">Digital IDP sent in about 8 minutes. Get all documentation you need for safe and legal driving abroad.</p>
            <ul className="chips">
              {IDP_INCLUDED.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="particulars">
            <p className="particulars__title">International Driving Permit</p>
            <dl>
              {[
                ["Format", "ISO/IEC Version 2001"],
                ["Validity", "12 months"],
                ["Countries", "120+ accepted"],
                ["Languages", "12 included"],
                ["Delivery", "Digital in minutes"],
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
          <h2>Pricing and packages</h2>
          <p className="lead">Digital IDP only for now. 12 month validity and global acceptance. Need it in under 3 minutes? Add $19 at checkout.</p>
          <Pricing />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Travel safely with IDB</h2>
          <p className="lead">With 24/7 support and secure processing, you&apos;re never alone on the road.</p>
          <label className="sr" htmlFor="travel-safe-note">
            Security note
          </label>
          <p id="travel-safe-note" className="note">
            256-bit SSL encryption · Fraud detection · Money-back guarantee
          </p>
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
            <h2>120+ countries · Check your route</h2>
            <Link href="/countries">View all destinations</Link>
          </div>
          <p className="lead">An International Driving Permit is recommended for international travel. Confirm your destination before you go.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Happy drivers</h2>
          <div className="rules">
            {TESTIMONIALS.map(([who, where, quote]) => (
              <div key={who}>
                <h3>
                  {who} · {where}
                </h3>
                <p>{quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="banner">
        <Image src="/photos/valley.jpg" alt="Road into a mountain valley" fill sizes="100vw" />
        <div className="wrap">
          <div className="banner__card">
            <h2>Get your International Driving Permit</h2>
            <p>Drive legally abroad. Digital IDP by email. Need it in under 3 minutes? Add $19 at checkout.</p>
            <Link href="/apply" className="btn btn--primary">
              Start my application
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split--faq">
          <div>
            <h2>Frequently asked questions</h2>
            <Link href="/faq">All questions</Link>
          </div>
          <Faq limit={8} />
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <h2>Ready for your next journey?</h2>
          <p>Get your International Driving Permit before you travel.</p>
          <Link href="/apply" className="btn btn--amber">
            Start my application
          </Link>
        </div>
      </section>
    </>
  );
}