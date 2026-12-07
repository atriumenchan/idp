"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { STEPS } from "@/lib/copy";

const FRAMES = [
  { src: "/images/idb/wing.jpg", alt: "" },
  { src: "/images/upload-desk.jpg", alt: "Hands reviewing papers beside laptops" },
  { src: "/images/idb/valley.jpg", alt: "Snow peaks above a cloud-filled valley" },
];

export function ChapterScroll() {
  const pin = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const node = pin.current;
    if (!node) return;
    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      const total = node.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      setIndex(Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const step = STEPS[index];

  return (
    <section className="bg-[#f3efe6]">
      <div className="mx-auto max-w-[1400px] px-5 pb-6 pt-16 lg:px-8">
        <p className="text-[13px] text-[#1f6f6b]">How it works</p>
        <h2 className="mt-2 max-w-xl font-serif text-[clamp(2rem,3vw,2.75rem)] leading-tight text-[#1c1915]">Three steps. Then the file.</h2>
        <Link href="/how-it-works" className="mt-4 inline-flex text-sm font-medium text-[#1f6f6b]">
          Read the full steps
        </Link>
      </div>

      <div className="space-y-10 px-5 pb-16 lg:hidden">
        {STEPS.map((item, itemIndex) => (
          <article key={item.title}>
            <div className="relative mb-4 h-56 overflow-hidden">
              <Image src={FRAMES[itemIndex].src} alt={FRAMES[itemIndex].alt} fill sizes="100vw" quality={90} className="object-cover" />
            </div>
            <p className="font-serif text-3xl text-[#1f6f6b]">0{itemIndex + 1}</p>
            <h3 className="mt-2 font-serif text-2xl text-[#1c1915]">{item.title}</h3>
            <p className="mt-2 text-[15px] leading-7 text-[#5c6560]">{item.body}</p>
          </article>
        ))}
      </div>

      <div ref={pin} className="relative hidden h-[280vh] lg:block">
        <div className="sticky top-0 grid h-screen grid-cols-2">
          <div className="relative">
            {FRAMES.map((frame, frameIndex) => (
              <Image
                key={frame.src}
                src={frame.src}
                alt={frame.alt}
                fill
                sizes="50vw"
                quality={90}
                className={`object-cover transition-opacity duration-700 ${frameIndex === index ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          <div className="flex flex-col justify-center bg-[#f3efe6] px-14">
            <p className="font-serif text-6xl text-[#1f6f6b]">0{index + 1}</p>
            <h3 className="mt-4 max-w-md font-serif text-4xl leading-tight text-[#1c1915]">{step.title}</h3>
            <p className="mt-4 max-w-md text-[17px] leading-8 text-[#5c6560]">{step.body}</p>
            <div className="mt-10 flex gap-3">
              {STEPS.map((item, itemIndex) => (
                <span key={item.title} className={`h-px w-10 ${itemIndex <= index ? "bg-[#1f6f6b]" : "bg-[#1c1915]/15"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
