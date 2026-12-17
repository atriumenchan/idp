import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "FAQ" };

export default function Page() {
  return (
    <>
      <PageHead title="Questions" lead="What the translation is, what it is not, and how an order moves from the form to the file." />
      <section className="section">
        <div className="wrap narrow">
          <Faq />
          <Link href="/apply" className="btn btn--primary gap">
            Begin application
          </Link>
        </div>
      </section>
    </>
  );
}
