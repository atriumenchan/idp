import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import PageHead from "@/components/PageHead";
import Pricing from "@/components/Pricing";

export const metadata: Metadata = { title: "Pricing" };

export default function Page() {
  return (
    <>
      <PageHead title="Pricing" lead="Digital file, or digital file and a printed card, kept available for 1, 2, or 3 years. The amount is calculated on the server from the package you choose." />
      <section className="section">
        <div className="wrap">
          <Pricing />
          <div className="rules">
            <div>
              <h2>Shipping</h2>
              <p>The printed card is posted to the address on the order. This site does not promise a delivery day. Status changes when the order is marked shipped.</p>
            </div>
            <div>
              <h2>Refunds</h2>
              <p>Available before the file is downloaded, or within 14 days of payment if it has not been downloaded. Printed orders can be refunded before the card is marked shipped.</p>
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
