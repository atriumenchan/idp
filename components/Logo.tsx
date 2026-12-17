import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="International Driving Bureau, home">
      <span className="logo__mark" aria-hidden="true">
        IDB
      </span>
      <span className="logo__name">
        International
        <br />
        Driving Bureau
      </span>
    </Link>
  );
}
