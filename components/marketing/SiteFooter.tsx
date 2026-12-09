import Link from "next/link";
import { LogoMark } from "@/components/marketing/Logo";
import { FooterNotice } from "@/components/marketing/FooterNotice";
import { PRODUCT_FULL_NAME } from "@/lib/copy";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-ivory">
      <div className="shell grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <LogoMark light />
            <p className="font-serif text-2xl leading-none">{PRODUCT_FULL_NAME}</p>
          </div>
        </div>
        <div className="md:col-span-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory/45">Service</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li><Link href="/how-it-works" className="transition-colors hover:text-white">How it works</Link></li>
            <li><Link href="/countries" className="transition-colors hover:text-white">Country checker</Link></li>
            <li><Link href="/pricing" className="transition-colors hover:text-white">Pricing</Link></li>
            <li><Link href="/apply" className="transition-colors hover:text-white">Begin application</Link></li>
            <li><Link href="/faq" className="transition-colors hover:text-white">Questions</Link></li>
            <li><Link href="/order/lookup" className="transition-colors hover:text-white">Check an order</Link></li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory/45">Company</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li><Link href="/contact" className="transition-colors hover:text-white">Contact</Link></li>
            <li><Link href="/privacy" className="transition-colors hover:text-white">Privacy</Link></li>
            <li><Link href="/terms" className="transition-colors hover:text-white">Terms</Link></li>
            <li><Link href="/refund" className="transition-colors hover:text-white">Refund policy</Link></li>
            <li><Link href="/shipping" className="transition-colors hover:text-white">Shipping policy</Link></li>
            <li><Link href="/legal-disclaimer" className="transition-colors hover:text-white">Legal disclaimer</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <div className="shell text-center">
          <FooterNotice />
          <p className="mt-3 text-xs tracking-wide text-ivory/45">© {new Date().getFullYear()} {PRODUCT_FULL_NAME}</p>
        </div>
      </div>
    </footer>
  );
}
