import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { CaseStudiesGrid } from "@/components/sections/CaseStudiesGrid";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = buildMetadata({
  title: "Industries We Serve: Industry-Specific SEO Strategies",
  description: "SEO strategies built for ecommerce, fashion, fintech, travel, real estate, healthcare, logistics, SaaS, media and B2B businesses across six international markets.",
  path: "/industries/",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries/" }]}
        eyebrow="Industries"
        title={"Industry-specific strategies.\nMeasurable growth."}
        sub="Search behaviour, regulation and competition look different in every sector. Our playbooks are built around the realities of yours."
      />
      <IndustriesGrid heading={false} />
      <CaseStudiesGrid limit={3} />
      <FinalCTA use3D={false} />
    </>
  );
}
