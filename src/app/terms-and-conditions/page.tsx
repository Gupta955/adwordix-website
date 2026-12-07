import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/ui/LegalPage";
import { termsHtml, LEGAL_UPDATED } from "@/content/legal";

export const metadata = buildMetadata({ title: "Terms and Conditions", description: "Terms governing the use of the Adwordix website, its content and information.", path: "/terms-and-conditions/" });

export default function Page() {
  return <LegalPage title="Terms and Conditions" path="/terms-and-conditions/" updated={LEGAL_UPDATED} html={termsHtml} />;
}
