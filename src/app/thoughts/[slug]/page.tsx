import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentBody } from "@/components/content/content-body";
import { Tag } from "@/components/ui/tag";
import { getPublishedBySlug, getThoughts } from "@/lib/content/loader";
import { formatDate, formatLabel } from "@/lib/content/presentation";
import { renderMdx } from "@/lib/content/render-mdx";
import { createPageMetadata } from "@/lib/seo/metadata";
import { AnalyticsEvent } from "@/components/analytics/analytics-provider";

type ThoughtPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getThoughts().map(({ metadata }) => ({ slug: metadata.slug }));
}

export async function generateMetadata({ params }: ThoughtPageProps): Promise<Metadata> {
  const { slug } = await params;
  const thought = getPublishedBySlug("thoughts", slug);
  if (!thought) return { title: "Thought not found | Duy Anh" };
  return createPageMetadata({
    title: thought.metadata.title + " | Thoughts | Duy Anh",
    description: thought.metadata.description,
    pathname: "/thoughts/" + encodeURIComponent(thought.metadata.slug),
    openGraphType: "article",
  });
}

export default async function ThoughtDetailPage({ params }: ThoughtPageProps) {
  const { slug } = await params;
  const thought = getPublishedBySlug("thoughts", slug);
  if (!thought) notFound();

  const { metadata } = thought;
  const body = thought.body.trim() ? await renderMdx(thought.body) : null;
  const relatedProjects = (metadata.relatedProjects ?? [])
    .map((projectSlug) => getPublishedBySlug("projects", projectSlug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <main className="mx-auto max-w-site px-page py-14 sm:py-20">
      <AnalyticsEvent name="view_thought" />
      <nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted">
        <Link className="rounded-sm underline decoration-accent underline-offset-4 hover:text-foreground" href="/thoughts">Thoughts</Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <span aria-current="page">{metadata.title}</span>
      </nav>

      <article>
        <header className="max-w-reading border-b border-border pb-9 sm:pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <Tag>{formatLabel(metadata.format)}</Tag>
            <time className="text-sm text-muted" dateTime={metadata.date}>{formatDate(metadata.date)}</time>
          </div>
          <h1 className="mt-5 font-editorial text-4xl leading-tight sm:text-5xl lg:text-6xl">{metadata.title}</h1>
          <p className="mt-5 text-lg leading-8 text-muted">{metadata.description}</p>
          {metadata.tags?.length ? <div className="mt-6 flex flex-wrap gap-2">{metadata.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div> : null}
        </header>
        <div className="mt-10">
          {body ? (
            <ContentBody>{body}</ContentBody>
          ) : (
            <p className="max-w-reading border-l-2 border-accent pl-5 leading-7 text-muted">
              This entry does not have a published body yet.
            </p>
          )}
        </div>
      </article>

      {relatedProjects.length ? (
        <aside aria-labelledby="related-projects-title" className="mt-12 max-w-reading border-t border-border pt-7">
          <h2 className="font-editorial text-2xl" id="related-projects-title">Related projects</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {relatedProjects.map(({ metadata: project }) => (
              <li key={project.slug}>
                <Link className="inline-flex min-h-11 items-center rounded-lg font-medium underline decoration-accent underline-offset-4 hover:text-muted" href={"/projects/" + project.slug}>
                  {project.title} <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      ) : null}
    </main>
  );
}
