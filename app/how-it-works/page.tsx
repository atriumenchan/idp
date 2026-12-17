import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { STEPS } from "@/lib/content";

export const metadata: Metadata = { title: "How it works" };

export default function Page() {
  return (
    <>
      <PageHead title="How it works" lead="You already hold a valid driving licence. International Driving Bureau translates the details you provide into a private digital file, with an optional printed card." />
      <section className="section">
        <div className="wrap">
          <ol className="road">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <span className="road__stop">{index + 1}</span>
                <h2>{step.title}</h2>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="disclaimer">
            Driving rules are set by the place you visit. This translation does not decide them. If a destination asks for the official document, use the <Link href="/countries">country checker</Link> and confirm the issuer yourself.
          </p>
          <Link href="/apply" className="btn btn--primary">
            Begin application
          </Link>
        </div>
      </section>
    </>
  );
}
