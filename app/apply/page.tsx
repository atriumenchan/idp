import type { Metadata } from "next";
import { ApplyWizard } from "@/components/forms/ApplyWizard";

export const metadata: Metadata = { title: "Apply" };

export default function ApplyPage() {
  return (
    <article className="bg-white">
      <div className="mx-auto grid max-w-site gap-10 px-5 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:py-16">
        <div>
          <p className="kicker">Application</p>
          <h1 className="mt-4 font-serif text-5xl leading-[0.95] text-navy">Start your translation</h1>
          <p className="mt-4 text-base leading-relaxed text-mute">
            Confirm the licence is valid, enter the details printed on it, upload three files, choose a package, then review. The first save is stored on the server.
          </p>
          <ol className="mt-8 space-y-3 text-sm text-mute">
            <li>01 — Eligibility</li>
            <li>02 — Details on the licence</li>
            <li>03 — Front, back, and a portrait</li>
            <li>04 — File, or file and card</li>
            <li>05 — Review, then payment</li>
          </ol>
        </div>
        <div className="border border-line bg-ivory p-5 sm:p-8">
          <ApplyWizard />
        </div>
      </div>
    </article>
  );
}
