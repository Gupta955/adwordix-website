import { renderOg, ogSize } from "@/lib/og";
import { getPost, posts } from "@/content/blog";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Adwordix blog article";
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  return renderOg({ eyebrow: p?.category ?? "Blog", title: p?.title ?? "Adwordix Blog" });
}
