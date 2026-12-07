import { PageHero } from "./PageHero";
import { formatDate } from "@/utils/cn";

/** Shared layout for legal documents. Body is trusted HTML authored in-repo. */
export function LegalPage({ title, path, updated, html }: { title: string; path: string; updated: string; html: string }) {
  return (
    <>
      <PageHero compact crumbs={[{ name: title, path }]} eyebrow="Legal" title={title} sub={`Last updated ${formatDate(updated)}`} primary={null} visual={false} />
      <section className="pb-28">
        <div className="container-x max-w-3xl">
          <div className="prose-adx" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </section>
    </>
  );
}
