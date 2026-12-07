"use client";

import Image from "next/image";
import { useRef } from "react";

const FRAMES = [
  { src: "/images/idb/night-drive.jpg", alt: "A road at night, seen from the driver's seat" },
  { src: "/images/idb/car.jpg", alt: "An orange car parked along a street" },
  { src: "/images/idb/coast-road.jpg", alt: "" },
  { src: "/images/idb/terminal.jpg", alt: "" },
  { src: "/images/hero-travel.jpg", alt: "" },
];

export function PhotoRail() {
  const scroller = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scroller}
      className="flex cursor-grab gap-5 overflow-x-auto px-5 pb-4 pt-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {FRAMES.map((frame) => (
        <figure key={frame.src} className="relative h-[52vh] min-h-[280px] w-[78vw] shrink-0 snap-center overflow-hidden sm:w-[52vw] lg:w-[38vw]">
          <Image src={frame.src} alt={frame.alt} fill sizes="80vw" quality={90} className="object-cover transition duration-700 hover:scale-105" />
        </figure>
      ))}
    </div>
  );
}
