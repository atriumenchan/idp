import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { LEGAL } from "@/lib/content";

export const metadata: Metadata = { title: LEGAL["legal-disclaimer"].title };

export default function Page() {
  return <LegalPage slug="legal-disclaimer" />;
}
