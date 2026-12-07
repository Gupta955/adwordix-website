import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { BlogList } from "@/components/blog/BlogList";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = buildMetadata({
  title: "SEO, GEO & AI Search Blog",
  description: "Practical insights on SEO, generative engine optimization, answer engine optimization, technical SEO and white-label SEO from the Adwordix team.",
  path: "/blog/",
});

export default function BlogPage() {
  return (
    <>
      <PageHero compact crumbs={[{ name: "Blog", path: "/blog/" }]} eyebrow="Insights" title={"Notes from the\nfrontier of search."} sub="Practical guides on SEO, GEO, AEO and AI search — written for marketers and founders who want results, not jargon." primary={null} visual={false} />
      <BlogList page={1} />
      <FinalCTA use3D={false} />
    </>
  );
}
