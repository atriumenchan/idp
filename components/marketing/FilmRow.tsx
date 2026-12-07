"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FRAMES = [
  { src: "/images/idb/coast-road.jpg", alt: "", className: "w-[78vw] sm:w-[46vw]" },
  { src: "/images/idb/night-drive.jpg", alt: "A road at night, seen from the driver's seat", className: "w-[62vw] sm:w-[34vw]" },
  { src: "/images/airport-dusk.jpg", alt: "", className: "w-[70vw] sm:w-[40vw]" },
  { src: "/images/idb/terminal.jpg", alt: "", className: "w-[64vw] sm:w-[32vw]" },
];

export function FilmRow() {
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (!track.current) return;
      gsap.to(track.current, {
        x: () => -(track.current!.scrollWidth - window.innerWidth + 48),
        ease: "none",
        scrollTrigger: {
          trigger: track.current.parentElement,
          start: "top 80%",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="overflow-hidden bg-[#f3efe6]">
      <div ref={track} className="flex w-max gap-3 px-5 py-2">
        {FRAMES.map((frame) => (
          <figure key={frame.src} className={`relative h-[58vh] min-h-[280px] shrink-0 overflow-hidden ${frame.className}`}>
            <Image src={frame.src} alt={frame.alt} fill sizes="80vw" quality={90} className="object-cover" />
          </figure>
        ))}
      </div>
    </div>
  );
}
