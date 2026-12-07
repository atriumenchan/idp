export function LogoMark({ className = "h-10 w-10", light = false }: { className?: string; light?: boolean }) {
  return (
    <span
      className={`grid place-items-center border font-sans text-[11px] font-semibold tracking-[0.14em] ${
        light ? "border-ivory/40 bg-transparent text-ivory" : "border-navy bg-navy text-ivory"
      } ${className}`}
      aria-hidden="true"
    >
      IDB
    </span>
  );
}
