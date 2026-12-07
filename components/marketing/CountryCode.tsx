export function CountryCode({ code }: { code: string }) {
  return (
    <span aria-hidden="true" className="inline-block w-7 shrink-0 text-left text-[11px] font-semibold tracking-[0.16em] text-[#1f6f6b]">
      {code.toUpperCase()}
    </span>
  );
}
