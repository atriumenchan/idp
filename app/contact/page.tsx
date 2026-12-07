import type { Metadata } from "next";
import { ContactForm } from "@/app/contact/ContactForm";
import Link from "next/link";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <article>
      <div className="mx-auto grid max-w-site gap-12 px-5 py-16 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="kicker">Support</p>
          <h1 className="mt-4 font-serif text-6xl leading-[0.95] text-navy">Contact</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-mute">
            Send a message and we reply by email. This demonstration has no phone line and no live chat. The form sends only when email is configured.
          </p>
          <div className="mt-10 space-y-6 border-t border-line pt-6 text-sm leading-relaxed">
            <p>
              Order status is on <Link className="font-semibold text-teal" href="/order/lookup">Check an order</Link>. Use the email from the application and the order id.
            </p>
            <p>
              Short answers are on the <Link className="font-semibold text-teal" href="/faq">FAQ</Link>.
            </p>
          </div>
        </div>
        <div className="border border-line bg-white p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </article>
  );
}
