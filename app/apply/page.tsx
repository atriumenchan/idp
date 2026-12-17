import type { Metadata } from "next";
import { Suspense } from "react";
import ApplyWizard from "@/components/ApplyWizard";

export const metadata: Metadata = { title: "Apply" };

export default function Page() {
  return (
    <section className="section">
      <div className="wrap split split--faq">
        <div>
          <h1>Start your translation</h1>
          <p className="lead">Confirm the licence is valid, enter the details printed on it, upload three files, choose a package, then review.</p>
          <p className="disclaimer">This prepares a private translation. It is not an International Driving Permit.</p>
        </div>
        <Suspense fallback={<p className="note">Loading the application…</p>}>
          <ApplyWizard />
        </Suspense>
      </div>
    </section>
  );
}
