import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { STEPS } from "@/lib/copy";

const images = [
  { src: "/images/idb/car.jpg", alt: "An orange car parked along a street" },
  { src: "/images/idb/night-drive.jpg", alt: "A road at night, seen from the driver's seat" },
  { src: "/images/idb/terminal.jpg", alt: "An airport terminal at night" },
];

export const metadata: Metadata = { title: "How it works" };

export default function HowItWorksPage() {
  return (
    <article>
      <header className="border-b border-line bg-white">
        <div className="mx-auto max-w-site px-5 py-16 md:py-20">
          <p className="kicker">The application</p>
          <h1 className="mt-4 max-w-3xl font-serif text-6xl leading-[0.95] text-navy">How it works</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mute">
            You already hold a valid driving licence. International Driving Bureau translates the details you provide into a private digital file, with an optional printed card.
          </p>
        </div>
      </header>
      <ol>
        {STEPS.map((step, index) => (
          <li key={step.title} className={`border-b border-line ${index % 2 === 1 ? "bg-white" : "bg-ivory"}`}>
            <div className="mx-auto grid max-w-site items-center gap-8 px-5 py-12 md:grid-cols-2 md:py-16">
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <p className="font-serif text-6xl text-navy/20">0{index + 1}</p>
                <h2 className="mt-2 font-serif text-4xl text-navy">{step.title}</h2>
                <p className="mt-3 max-w-md leading-relaxed text-mute">{step.body}</p>
              </div>
              <div className={`photo-frame relative h-64 overflow-hidden md:h-80 ${index % 2 === 1 ? "md:order-1" : ""}`}>
                <Image src={images[index].src} alt={images[index].alt} fill sizes="(min-width: 768px) 50vw, 100vw" quality={90} className="object-cover" />
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="mx-auto max-w-site px-5 py-14">
        <p className="max-w-2xl text-sm leading-relaxed text-mute">
          Driving rules are set by the place you visit. This translation does not decide them. If a destination asks for the official document, use the{" "}
          <Link className="font-semibold text-teal" href="/countries">country checker</Link> and confirm the issuer yourself.
        </p>
        <Link href="/apply" className="btn mt-6">Begin application</Link>
      </div>
    </article>
  );
}
