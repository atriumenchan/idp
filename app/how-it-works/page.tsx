import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { STEPS } from "@/lib/content";

export const metadata: Metadata = { title: "How it works" };

export default function Page() {
  return (
    <>
      <PageHead title="How it works" lead="Request your International Driving Permit in minutes. Digital IDP by email, with optional print booklet and card." />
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
            Always carry your valid domestic licence with your IDP. Use the <Link href="/countries">country checker</Link> before you travel.
          </p>
          <Link href="/apply" className="btn btn--primary">
            Begin application
          </Link>
        </div>
      </section>
    </>
  );
}
