"use client";

import Image from "next/image";
import { useRef } from "react";

export function HoverMask({
  base,
  reveal,
  alt,
}: {
  base: string;
  reveal: string;
  alt: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function move(event: React.MouseEvent<HTMLDivElement>) {
    const node = ref.current;
    if (!node) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    node.style.clipPath = `circle(18% at ${x}% ${y}%)`;
  }

  function leave() {
    if (!ref.current) return;
    ref.current.style.clipPath = "circle(0% at 50% 50%)";
  }

  return (
    <div className="relative min-h-[420px] overflow-hidden lg:min-h-[640px]" onMouseMove={move} onMouseLeave={leave}>
      <Image src={base} alt={alt} fill sizes="100vw" className="object-cover" />
      <div ref={ref} className="absolute inset-0 transition-[clip-path] duration-300 ease-out" style={{ clipPath: "circle(0% at 50% 50%)" }}>
        <Image src={reveal} alt="" fill sizes="100vw" className="object-cover" />
      </div>
    </div>
  );
}
