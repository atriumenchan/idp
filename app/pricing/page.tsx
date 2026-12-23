import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import PageHead from "@/components/PageHead";
import Pricing from "@/components/Pricing";

export const metadata: Metadata = { title: "Pricing" };

export default function Page() {
  return (
    <>
      <PageHead title="Pricing" lead="Digital IDP only for now. 12 month validity and email delivery. Need it in under 3 minutes? Add $19 at checkout." />
      <section className="section">
        <div className="wrap">
          <Pricing />
          <div className="rules">
            <div>
              <h2>Delivery</h2>
              <p>Orders are digital only right now. The file is emailed after payment. Rush processing for under 3 minutes is an optional extra.</p>
            </div>
            <div>
              <h2>Refunds</h2>
              <p>Available before the file is downloaded, or within 14 days of payment if it has not been downloaded.</p>
              <Link href="/refund">Read the refund rule</Link>
            </div>
            <div>
              <h2>Resend</h2>
              <p>While the order is active, another email of the digital file is free.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--tint">
        <div className="wrap split split--faq">
          <h2>Pricing questions</h2>
          <Faq limit={5} />
        </div>
      </section>
    </>
  );
}
