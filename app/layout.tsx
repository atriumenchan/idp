import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Overpass } from "next/font/google";
import CookieNotice from "@/components/CookieNotice";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { PRODUCT_DESCRIPTION, PRODUCT_FULL_NAME } from "@/lib/copy";
import "./globals.css";

const display = Overpass({ variable: "--f-display", subsets: ["latin"], weight: ["800"] });
const body = Atkinson_Hyperlegible({ variable: "--f-body", subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: PRODUCT_FULL_NAME, template: `%s · ${PRODUCT_FULL_NAME}` },
  description: PRODUCT_DESCRIPTION,
  openGraph: {
    title: PRODUCT_FULL_NAME,
    description: PRODUCT_DESCRIPTION,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieNotice />
      </body>
    </html>
  );
}
