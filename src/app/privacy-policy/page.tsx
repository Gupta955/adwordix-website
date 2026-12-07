import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/ui/LegalPage";
import { privacyHtml, LEGAL_UPDATED } from "@/content/legal";

export const metadata = buildMetadata({ title: "Privacy Policy", description: "How Adwordix collects, uses and protects personal information submitted through this website.", path: "/privacy-policy/" });

export default function Page() {
  return <LegalPage title="Privacy Policy" path="/privacy-policy/" updated={LEGAL_UPDATED} html={privacyHtml} />;
}
