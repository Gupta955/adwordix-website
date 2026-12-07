import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { sortedPosts, BLOG_PAGE_SIZE } from "@/content/blog";
import { formatDate } from "@/utils/cn";
import { Reveal } from "@/components/ui/Reveal";

export const totalBlogPages = Math.max(1, Math.ceil(sortedPosts.length / BLOG_PAGE_SIZE));
const pageHref = (n: number) => (n === 1 ? "/blog/" : `/blog/page/${n}/`);

export function BlogList({ page }: { page: number }) {
  const posts = sortedPosts.slice((page - 1) * BLOG_PAGE_SIZE, page * BLOG_PAGE_SIZE);
  const [featured, ...rest] = posts;
  return (
    <section className="section !pt-0" aria-label="Articles">
      <div className="container-x">
        {featured && page === 1 && (
          <Reveal>
            <Link href={`/blog/${featured.slug}/`} className="group glass glow-border grid overflow-hidden rounded-[2rem] lg:grid-cols-2">
              <div aria-hidden className="relative min-h-60 bg-[radial-gradient(circle_at_30%_30%,rgba(102,92,255,.6),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(0,213,255,.35),transparent_50%)]">
                <div className="absolute inset-0 bg-grid opacity-60" />
                <span className="absolute bottom-6 left-6 font-display text-7xl font-bold text-white/10">{featured.category}</span>
              </div>
              <div className="p-8 md:p-12">
                <p className="text-xs uppercase tracking-widest text-cyan">Featured · {featured.category}</p>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-white group-hover:text-gradient">{featured.title}</h2>
                <p className="mt-4 text-mist">{featured.description}</p>
                <p className="mt-8 text-sm text-white/50"><time dateTime={featured.date}>{formatDate(featured.date)}</time> · {featured.readMinutes} min read</p>
              </div>
            </Link>
          </Reveal>
        )}
        <Reveal as="ul" stagger={0.08} className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(page === 1 ? rest : posts).map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}/`} className="group glass flex h-full flex-col rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-1.5">
                <p className="text-xs uppercase tracking-widest text-cyan">{p.category}</p>
                <h2 className="mt-4 font-display text-xl font-semibold leading-snug text-white">{p.title}</h2>
                <p className="mt-3 flex-1 text-sm text-mist">{p.description}</p>
                <div className="mt-6 flex items-center justify-between text-sm text-white/50">
                  <span><time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readMinutes} min</span>
                  <ArrowUpRight className="size-4 group-hover:text-cyan" aria-hidden />
                </div>
              </Link>
            </li>
          ))}
        </Reveal>
        {totalBlogPages > 1 && (
          <nav aria-label="Blog pagination" className="mt-14 flex items-center justify-center gap-2">
            {page > 1 && <Link href={pageHref(page - 1)} rel="prev" className="grid size-11 place-items-center rounded-full border border-white/15 hover:border-cyan" aria-label="Previous page"><ChevronLeft className="size-4" aria-hidden /></Link>}
            {Array.from({ length: totalBlogPages }, (_, i) => i + 1).map((n) => (
              <Link key={n} href={pageHref(n)} aria-current={n === page ? "page" : undefined} className={`grid size-11 place-items-center rounded-full border text-sm ${n === page ? "border-cyan bg-cyan/10 text-white" : "border-white/15 text-mist hover:border-white/40"}`}>{n}</Link>
            ))}
            {page < totalBlogPages && <Link href={pageHref(page + 1)} rel="next" className="grid size-11 place-items-center rounded-full border border-white/15 hover:border-cyan" aria-label="Next page"><ChevronRight className="size-4" aria-hidden /></Link>}
          </nav>
        )}
      </div>
    </section>
  );
}
