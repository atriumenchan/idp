import type { Metadata } from "next";
import { Suspense } from "react";
import CheckoutForm from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "Apply" };

export default function Page() {
  return (
    <section className="section">
      <div className="wrap">
        <header className="co__head">
          <h1>Get your International Driving Permit</h1>
          <p className="lead">Drive legally abroad in 3 minutes. Details, documents, and payment on one page.</p>
        </header>
        <Suspense fallback={<p className="note">Loading the form…</p>}>
          <CheckoutForm />
        </Suspense>
      </div>
    </section>
  );
}
