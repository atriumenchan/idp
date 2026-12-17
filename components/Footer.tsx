import Link from "next/link";
import { BUY_NOTICE } from "@/lib/copy";
import Logo from "./Logo";

const SERVICE = [
  ["/how-it-works", "How it works"],
  ["/countries", "Country checker"],
  ["/pricing", "Pricing"],
  ["/apply", "Begin application"],
  ["/faq", "Questions"],
  ["/order/lookup", "Check an order"],
] as const;
const COMPANY = [
  ["/contact", "Contact"],
  ["/privacy", "Privacy"],
  ["/terms", "Terms"],
  ["/refund", "Refund policy"],
  ["/shipping", "Shipping policy"],
  ["/legal-disclaimer", "Legal disclaimer"],
] as const;

function Col({ title, links }: { title: string; links: readonly (readonly [string, string])[] }) {
  return (
    <div>
      <h2 className="footer__title">{title}</h2>
      <ul>
        {links.map(([href, label]) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__about">
          <Logo />
          <p>A private translation service. Not a government office or automobile club, and it does not issue International Driving Permits.</p>
        </div>
        <Col title="Service" links={SERVICE} />
        <Col title="Company" links={COMPANY} />
        <p className="footer__notice">{BUY_NOTICE}</p>
        <p className="footer__legal">
          © 2026 International Driving Bureau. Photographs:{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Utah_State_Route_24,_Near_Mile_92_view_in_Direction_North-West_110814_2.jpg">DXR</a> (CC BY-SA 3.0),{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Snostskali_Valley,_Mountain_road,_Khevi,_Georgia.jpg">Vyacheslav Argenberg</a> (CC BY 4.0),{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Road_Padum_Zanskar_Range_Jun24_A7CR_00818.jpg">Timothy A. Gonsalves</a> (CC BY-SA 4.0), via Wikimedia Commons.
        </p>
      </div>
    </footer>
  );
}
