import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentBody } from "@/components/content/content-body";
import { StatusLabel } from "@/components/ui/status-label";
import { Tag } from "@/components/ui/tag";
import { getProjects, getPublishedBySlug } from "@/lib/content/loader";
import { formatDate, formatLabel } from "@/lib/content/presentation";
import { renderMdx } from "@/lib/content/render-mdx";
import { createPageMetadata } from "@/lib/seo/metadata";
import { AnalyticsEvent } from "@/components/analytics/analytics-provider";
import { TrackedLink } from "@/components/analytics/tracked-link";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ metadata }) => ({ slug: metadata.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getPublishedBySlug("projects", slug);
  if (!project) return { title: "Project not found | Duy Anh" };
  return createPageMetadata({
    title: project.metadata.title + " | Projects | Duy Anh",
    description: project.metadata.description,
    pathname: "/projects/" + encodeURIComponent(project.metadata.slug),
    openGraphType: "article",
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getPublishedBySlug("projects", slug);
  if (!project) notFound();

  const { metadata } = project;
  const body = project.body.trim() ? await renderMdx(project.body) : null;

  return (
    <main className="mx-auto max-w-site px-page py-14 sm:py-20">
      <AnalyticsEvent name="view_project" />
      <nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted">
        <Link className="rounded-sm underline decoration-accent underline-offset-4 hover:text-foreground" href="/projects">Projects</Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <span aria-current="page">{metadata.title}</span>
      </nav>

      <header className="max-w-reading border-b border-border pb-9 sm:pb-12">
        <div className="flex flex-wrap items-center gap-4">
          <StatusLabel status={metadata.status} />
          <time className="text-sm text-muted" dateTime={metadata.date}>{formatDate(metadata.date)}</time>
        </div>
        <h1 className="mt-5 font-editorial text-4xl leading-tight sm:text-5xl lg:text-6xl">{metadata.title}</h1>
        <p className="mt-5 text-lg leading-8 text-muted">{metadata.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {metadata.categories.map((category) => (
            <Tag className={category === metadata.primaryCategory ? "border-accent text-foreground" : ""} key={category}>
              {formatLabel(category)}{category === metadata.primaryCategory ? " · Primary" : ""}
            </Tag>
          ))}
          {metadata.tags?.map((tag) => <Tag key={tag}>{tag}</Tag>)}
        </div>
      </header>

      {metadata.categoryHighlights?.length ? (
        <section aria-labelledby="contributions-title" className="max-w-reading border-b border-border py-8">
          <h2 className="font-editorial text-2xl" id="contributions-title">Category contributions</h2>
          <ul className="mt-4 space-y-3">
            {metadata.categoryHighlights.map((highlight) => (
              <li className="leading-7 text-muted" key={highlight.category}>
                <span className="font-semibold text-foreground">{formatLabel(highlight.category)}:</span> {highlight.contribution}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mt-10">
        {body ? (
          <ContentBody>{body}</ContentBody>
        ) : (
          <p className="max-w-reading border-l-2 border-accent pl-5 leading-7 text-muted">
            A detailed write-up for this project is not available yet.
          </p>
        )}
      </div>

      {(metadata.repositoryUrl || metadata.demoUrl) ? (
        <nav aria-label="Project links" className="mt-10 flex flex-wrap gap-3 border-t border-border pt-6">
          {metadata.repositoryUrl ? <TrackedLink className="inline-flex min-h-11 items-center rounded-lg underline decoration-accent underline-offset-4" events={[{ name: "outbound_link_click" }]} href={metadata.repositoryUrl} rel="noreferrer" target="_blank">Repository <span className="ml-2" aria-hidden="true">↗</span></TrackedLink> : null}
          {metadata.demoUrl ? <TrackedLink className="inline-flex min-h-11 items-center rounded-lg underline decoration-accent underline-offset-4" events={[{ name: "outbound_link_click" }]} href={metadata.demoUrl} rel="noreferrer" target="_blank">Live demo <span className="ml-2" aria-hidden="true">↗</span></TrackedLink> : null}
        </nav>
      ) : null}
    </main>
  );
}
