export function CountryCode({ code }: { code: string }) {
  return (
    <span aria-hidden="true" className="inline-block w-7 shrink-0 text-left text-[11px] font-semibold tracking-[0.16em] text-[#4C57E8]">
      {code.toUpperCase()}
    </span>
  );
}
