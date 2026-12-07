import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { posts, getPost, sortedPosts } from "@/content/blog";
import { buildMetadata, articleSchema } from "@/lib/seo";
import { formatDate } from "@/utils/cn";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { siteConfig } from "@/config/site";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) return {};
  return buildMetadata({ title: p.title, description: p.description, path: `/blog/${p.slug}/`, type: "article", publishedTime: p.date, modifiedTime: p.updated || p.date });
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}/`;
  const more = sortedPosts.filter((x) => x.slug !== p.slug).slice(0, 2);
  return (
    <>
      <article>
        <header className="relative overflow-hidden pt-36 pb-14 md:pt-44">
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-50" />
          <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-96 w-[800px] -translate-x-1/2 rounded-full bg-violet/20 blur-[130px]" />
          <div className="container-x max-w-4xl">
            <Breadcrumbs items={[{ name: "Blog", path: "/blog/" }, { name: p.title, path }]} />
            <p className="eyebrow mt-10">{p.category}</p>
            <h1 className="mt-6 font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.05] tracking-tight text-white animate-[fade-up_1s_both]">{p.title}</h1>
            <p className="mt-6 text-lg text-mist">{p.description}</p>
            <p className="mt-8 text-sm text-white/50">
              By {p.author} · <time dateTime={p.date}>{formatDate(p.date)}</time>
              {p.updated && <> · Updated <time dateTime={p.updated}>{formatDate(p.updated)}</time></>} · {p.readMinutes} min read
            </p>
          </div>
        </header>
        <div className="container-x max-w-3xl pb-20">
          {/* Body is trusted HTML authored in-repo (src/content/blog.ts) */}
          <div className="prose-adx" dangerouslySetInnerHTML={{ __html: p.body }} />
          <aside className="glass glow-border mt-16 rounded-3xl p-8">
            <p className="font-display text-xl font-semibold text-white">Want this applied to your website?</p>
            <p className="mt-2 text-mist">Get a free audit covering technical SEO, content gaps and AI search visibility.</p>
            <Link href={siteConfig.audit.href} className="mt-5 inline-flex items-center gap-1.5 font-semibold text-cyan">Get your free SEO audit <ArrowUpRight className="size-4" aria-hidden /></Link>
          </aside>
          <nav aria-label="More articles" className="mt-16">
            <h2 className="font-display text-xl font-semibold text-white">Keep reading</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {more.map((m) => (
                <li key={m.slug}><Link href={`/blog/${m.slug}/`} className="glass block h-full rounded-2xl p-6 hover:border-cyan/40"><span className="text-xs text-cyan">{m.category}</span><span className="mt-2 block font-display text-lg text-white">{m.title}</span></Link></li>
              ))}
            </ul>
            <Link href="/blog/" className="mt-8 inline-flex items-center gap-2 text-sm text-mist hover:text-white"><ArrowLeft className="size-4" aria-hidden /> All articles</Link>
          </nav>
        </div>
      </article>
      <FinalCTA use3D={false} />
      <JsonLd data={articleSchema({ title: p.title, description: p.description, path, date: p.date, updated: p.updated, author: p.author })} />
    </>
  );
}
