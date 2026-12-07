import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { AuditSection } from "@/components/sections/AuditSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = buildMetadata({
  title: "SEO, AI Search & Digital Growth Services",
  description: "Explore Adwordix services: advanced SEO, AI SEO, GEO, AEO, technical SEO, local SEO, white-label SEO, link building, content, Google Ads, social and web development.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services/" }]}
        eyebrow="Our solutions"
        title={"Every channel where\nyour customers search."}
        sub="Twelve specialist services that work as one growth system — from technical foundations to AI search visibility, paid media and the website itself."
        secondary={{ label: "White label for agencies", href: "/white-label-seo/" }}
      />
      <ServicesGrid heading={false} />
      <ProcessTimeline />
      <AuditSection />
      <FinalCTA use3D={false} />
    </>
  );
}
