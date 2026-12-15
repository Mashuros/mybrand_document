import type { Metadata } from "next";
import { ThoughtExplorer } from "@/components/thoughts/thought-explorer";
import { getPublishedBySlug, getThoughts } from "@/lib/content/loader";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Thoughts | Duy Anh",
  description: "Writing, reflections, and learning notes.",
  pathname: "/thoughts",
});

export default function ThoughtsPage() {
  const thoughts = getThoughts().map(({ metadata }) => ({
    ...metadata,
    relatedProjects: metadata.relatedProjects?.flatMap((slug) => {
      const project = getPublishedBySlug("projects", slug);
      return project ? [{ slug, title: project.metadata.title }] : [];
    }),
  }));
  return (
    <main id="main-content" tabIndex={-1} className="main-content-target mx-auto min-h-[60vh] max-w-site px-page py-16 sm:py-24">
      <header className="max-w-reading">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Notes & perspectives</p>
        <h1 className="mt-4 font-editorial text-5xl leading-tight sm:text-6xl">Thoughts</h1>
        <p className="mt-5 text-lg leading-8 text-muted">A space for reflections, articles, and notes gathered through learning.</p>
      </header>
      <section aria-label="Thoughts collection" className="editorial-wash mt-12 px-6 py-8 sm:mt-16 sm:px-10 sm:py-10">
        <ThoughtExplorer thoughts={thoughts} />
      </section>
    </main>
  );
}
