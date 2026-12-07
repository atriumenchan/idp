import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/marketing/FaqList";
import { PriceTable } from "@/components/marketing/PriceTable";

export const metadata: Metadata = { title: "Pricing" };

const NOTES = [
  {
    title: "Shipping",
    body: "The printed card is posted to the address on the order. This site does not promise a delivery day. Status changes when the order is marked shipped.",
  },
  {
    title: "Refunds",
    body: "Available before the file is downloaded, or within 14 days of payment if it has not been downloaded. Printed orders can be refunded before the card is marked shipped.",
  },
  {
    title: "Resend",
    body: "While the order is active, another email of the digital file is free.",
  },
];

export default function PricingPage() {
  return (
    <article>
      <header className="border-b border-line bg-white">
        <div className="mx-auto max-w-site px-5 py-16 md:py-20">
          <p className="kicker">Plans</p>
          <h1 className="mt-4 font-serif text-6xl leading-[0.95] text-navy">Pricing</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mute">
            Digital file, or digital file and a printed card, kept available for 1, 2, or 3 years. The amount is calculated on the server from the package you choose.
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-site px-5 py-14">
        <PriceTable />
        <div className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
          {NOTES.map((note) => (
            <article key={note.title}>
              <h2 className="font-serif text-3xl text-navy">{note.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-mute">{note.body}</p>
            </article>
          ))}
        </div>
        <h2 className="mt-16 font-serif text-4xl text-navy">Pricing questions</h2>
        <div className="mt-6">
          <FaqList limit={5} />
        </div>
        <Link href="/refund" className="mt-6 inline-flex text-sm font-semibold text-teal">
          Read the refund rule
        </Link>
      </div>
    </article>
  );
}
