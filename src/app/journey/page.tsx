import type { Metadata } from "next";
import Link from "next/link";
import { EmptyCollection } from "@/components/content/empty-collection";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { getJourney, getPublishedBySlug } from "@/lib/content/loader";
import { formatMonthYear, formatLabel } from "@/lib/content/presentation";
import { renderMdx } from "@/lib/content/render-mdx";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Journey | Duy Anh",
  description: "Milestones, experiences, and learning over time.",
  pathname: "/journey",
});

export default async function JourneyPage() {
  const entries = await Promise.all(
    getJourney()
      .sort((left, right) => right.metadata.date.localeCompare(left.metadata.date))
      .map(async (entry) => ({
        ...entry,
        body: entry.body.trim() ? await renderMdx(entry.body) : null,
        projects: (entry.metadata.relatedProjects ?? [])
          .map((slug) => getPublishedBySlug("projects", slug))
          .filter((project): project is NonNullable<typeof project> => Boolean(project)),
      })),
  );
  return (
    <main id="main-content" tabIndex={-1} className="main-content-target mx-auto min-h-[60vh] max-w-site px-page py-16 sm:py-24">
      <header className="max-w-reading">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Learning over time</p>
        <h1 className="mt-4 font-editorial text-5xl leading-tight sm:text-6xl">Journey</h1>
        <p className="mt-5 text-lg leading-8 text-muted">A considered record of experiences, changes in direction, and lessons over time.</p>
      </header>
      {entries.length === 0 ? (
      <section aria-label="Journey entries" className="editorial-wash mt-12 px-6 py-8 sm:px-10 sm:py-10">
          <EmptyCollection
            collection="journey entries"
            description="Milestones and experiences will be shared with context about what happened, why it mattered, and what changed or was learned."
          />
        </section>
      ) : (
        <ol aria-label="Journey timeline" className="relative mt-12 space-y-6 border-l border-border pl-6 sm:ml-3 sm:space-y-8">
          {entries.map((entry) => (
            <li className="relative" key={entry.metadata.slug}>
              <span aria-hidden="true" className="absolute -left-[calc(1.5rem+5px)] top-7 size-2.5 rounded-full border-2 border-background bg-accent-emphasis" />
              <Card>
                <div className="flex flex-wrap items-center gap-3">
                  <time className="text-sm text-muted" dateTime={entry.metadata.date}>{formatMonthYear(entry.metadata.date)}</time>
                  <Tag>{formatLabel(entry.metadata.type)}</Tag>
                  {entry.metadata.organization ? <span className="text-sm text-muted">{entry.metadata.organization}</span> : null}
                </div>
                <h2 className="mt-3 font-editorial text-2xl">{entry.metadata.title}</h2>
                <p className="mt-3 leading-7 text-muted">{entry.metadata.description}</p>
                {entry.body ? <div className="content-body mt-5 border-t border-border pt-4 text-sm leading-7 text-muted">{entry.body}</div> : null}
                {entry.projects.length ? (
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-border pt-3 text-sm">
                    {entry.projects.map((project) => (
                      <li key={project.metadata.slug}>
                        <Link className="inline-flex min-h-11 items-center rounded-sm font-medium underline text-accent-emphasis decoration-accent underline-offset-4" href={"/projects/" + project.metadata.slug}>
                          {project.metadata.title} <span aria-hidden="true" className="ml-2">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Card>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}
