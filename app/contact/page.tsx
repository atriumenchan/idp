import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return (
    <>
      <PageHead title="Contact" lead="Send a message and we reply by email. There is no phone line and no live chat. The form sends when email is configured." />
      <section className="section">
        <div className="wrap split split--faq">
          <div>
            <p>
              Order status is on <Link href="/order/lookup">Check an order</Link>. Use the email from the application and the order id.
            </p>
            <p className="note">
              Short answers are on the <Link href="/faq">FAQ</Link>.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
