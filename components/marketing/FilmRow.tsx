import Image from "next/image";

const FRAMES = [
  {
    src: "/images/idb/coast-road.jpg",
    alt: "A van on a desert road between red cliffs",
    frame: "lg:col-span-7 lg:h-[32rem]",
    focus: "object-[center_62%]",
  },
  {
    src: "/images/idb/night-drive.jpg",
    alt: "A road at night, seen from the driver's seat",
    frame: "lg:col-span-5 lg:h-[24rem]",
    focus: "object-center",
  },
];

export function FilmRow() {
  return (
    <div className="shell pb-2">
      <div className="grid gap-3 sm:gap-4 lg:grid-cols-12 lg:items-end">
        {FRAMES.map((frame) => (
          <figure key={frame.src} className={`relative h-72 overflow-hidden rounded-[1.25rem] sm:h-80 ${frame.frame}`}>
            <Image src={frame.src} alt={frame.alt} fill sizes="(min-width: 768px) 60vw, 100vw" quality={90} className={`object-cover ${frame.focus}`} />
          </figure>
        ))}
      </div>
    </div>
  );
}
