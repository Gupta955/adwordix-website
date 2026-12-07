import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { CaseStudiesGrid } from "@/components/sections/CaseStudiesGrid";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = buildMetadata({
  title: "SEO Case Studies: Strategies & Measurable Results",
  description: "See how Adwordix approaches SEO, GEO and local SEO challenges across ecommerce, SaaS, healthcare and more — the strategy, execution and results.",
  path: "/case-studies/",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Case Studies", path: "/case-studies/" }]}
        eyebrow="Case studies"
        title={"Real strategies.\nMeasurable results."}
        sub="How we diagnose problems, prioritise work and measure outcomes. The entries below are sample templates until verified client results are published."
      />
      <CaseStudiesGrid heading={false} />
      <FinalCTA use3D={false} title={"WANT RESULTS LIKE\nTHESE FOR YOUR BRAND?"} />
    </>
  );
}
