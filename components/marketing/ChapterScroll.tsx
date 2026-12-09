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
    <section className="bg-[#F4F6FB]">
      <div className="shell pb-6 pt-4">
        <p className="text-[13px] text-[#4C57E8]">How it works</p>
        <h2 className="mt-2 max-w-xl font-serif text-[clamp(2rem,3vw,2.75rem)] leading-tight text-[#0E1B2E]">Three steps. Then the file.</h2>
        <Link href="/how-it-works" className="mt-4 inline-flex text-sm font-medium text-[#4C57E8]">
          Read the full steps
        </Link>
      </div>

      <div className="shell space-y-10 pb-16 lg:hidden">
        {STEPS.map((item, itemIndex) => (
          <article key={item.title}>
            <div className="relative mb-4 h-56 overflow-hidden rounded-[1.25rem]">
              <Image src={FRAMES[itemIndex].src} alt={FRAMES[itemIndex].alt} fill sizes="100vw" quality={90} className="object-cover" />
            </div>
            <p className="font-serif text-3xl text-[#4C57E8]">0{itemIndex + 1}</p>
            <h3 className="mt-2 font-serif text-2xl text-[#0E1B2E]">{item.title}</h3>
            <p className="mt-2 text-[15px] leading-7 text-[#5A6A80]">{item.body}</p>
          </article>
        ))}
      </div>

      <div ref={pin} className="relative hidden h-[240vh] lg:block">
        <div className="sticky top-[4.5rem] flex h-[calc(100vh-4.5rem)] items-center">
          <div className="shell grid h-[min(680px,calc(100vh-8rem))] w-full grid-cols-2 items-stretch gap-8 xl:gap-12">
          <div className="relative overflow-hidden rounded-[1.25rem]">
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
          <div className="flex flex-col justify-center px-10 xl:px-14">
            <p className="font-serif text-6xl text-[#4C57E8]">0{index + 1}</p>
            <h3 className="mt-4 max-w-md font-serif text-4xl leading-tight text-[#0E1B2E]">{step.title}</h3>
            <p className="mt-4 max-w-md text-[17px] leading-8 text-[#5A6A80]">{step.body}</p>
            <div className="mt-10 flex gap-3">
              {STEPS.map((item, itemIndex) => (
                <span key={item.title} className={`h-px w-10 ${itemIndex <= index ? "bg-[#4C57E8]" : "bg-[#0E1B2E]/15"}`} />
              ))}
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
