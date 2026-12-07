import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/ui/LegalPage";
import { cookieHtml, LEGAL_UPDATED } from "@/content/legal";

export const metadata = buildMetadata({ title: "Cookie Policy", description: "How the Adwordix website uses cookies and similar technologies, and how to manage them.", path: "/cookie-policy/" });

export default function Page() {
  return <LegalPage title="Cookie Policy" path="/cookie-policy/" updated={LEGAL_UPDATED} html={cookieHtml} />;
}
