import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { BlogList, totalBlogPages } from "@/components/blog/BlogList";

export const dynamicParams = false;
export function generateStaticParams() {
  // Page 1 lives at /blog/. Returns [] until there are more posts than BLOG_PAGE_SIZE.
  return Array.from({ length: Math.max(0, totalBlogPages - 1) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }) {
  const n = Number((await params).page);
  return buildMetadata({ title: `SEO, GEO & AI Search Blog — Page ${n}`, description: `Page ${n} of the Adwordix blog: insights on SEO, GEO, AEO and AI search.`, path: `/blog/page/${n}/` });
}

export default async function BlogPaged({ params }: { params: Promise<{ page: string }> }) {
  const n = Number((await params).page);
  if (!Number.isInteger(n) || n < 2 || n > totalBlogPages) notFound();
  return (
    <>
      <PageHero compact crumbs={[{ name: "Blog", path: "/blog/" }, { name: `Page ${n}`, path: `/blog/page/${n}/` }]} eyebrow="Insights" title={`Blog — page ${n}`} primary={null} visual={false} />
      <BlogList page={n} />
    </>
  );
}
