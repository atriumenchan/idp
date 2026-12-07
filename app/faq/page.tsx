import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/marketing/FaqList";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <article>
      <header className="border-b border-line bg-white">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <p className="kicker">Help</p>
          <h1 className="mt-4 font-serif text-6xl leading-[0.95] text-navy">Questions</h1>
          <p className="mt-5 text-lg leading-relaxed text-mute">
            What the translation is, what it is not, and how an order moves from the form to the file.
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-5 py-12">
        <FaqList />
        <Link href="/apply" className="btn mt-10">Begin application</Link>
      </div>
    </article>
  );
}
