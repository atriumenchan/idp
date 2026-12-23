import type { Metadata } from "next";
import LookupForm from "@/components/LookupForm";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Check an order" };

export default function Page() {
  return (
    <>
      <PageHead title="Check an order" lead="Enter the order number from your confirmation (it looks like IDB-AB12CD34) and the email used on the application. The status is shown only when both match." />
      <section className="section">
        <div className="wrap form-narrow">
          <LookupForm />
        </div>
      </section>
    </>
  );
}
