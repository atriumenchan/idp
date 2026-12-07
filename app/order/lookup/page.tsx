import type { Metadata } from "next";
import { LookupForm } from "@/app/order/lookup/LookupForm";

export const metadata: Metadata = { title: "Check an order" };

export default function LookupPage() {
  return (
    <article className="mx-auto max-w-xl px-5 py-16">
      <p className="kicker">Orders</p>
      <h1 className="mt-4 font-serif text-5xl leading-[0.95] text-navy">Check an order</h1>
      <p className="mt-4 text-lg leading-relaxed text-mute">
        Enter the order id and the email used on the application. The status is shown only when both match.
      </p>
      <div className="mt-8 border border-line bg-white p-6">
        <LookupForm />
      </div>
    </article>
  );
}
