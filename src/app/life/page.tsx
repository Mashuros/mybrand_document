import type { Metadata } from "next";
import { EmptyCollection } from "@/components/content/empty-collection";
import { Card } from "@/components/ui/card";
import { ImageFrame } from "@/components/ui/image-frame";
import { Tag } from "@/components/ui/tag";
import { getLife } from "@/lib/content/loader";
import { formatDate, formatLabel } from "@/lib/content/presentation";
import { renderMdx } from "@/lib/content/render-mdx";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Life | Duy Anh",
  description: "Selected interests and experiences beyond work.",
  pathname: "/life",
});

export default async function LifePage() {
  const entries = await Promise.all(
    getLife()
      .sort((left, right) => right.metadata.date.localeCompare(left.metadata.date))
      .map(async (entry) => ({
        ...entry,
        body: entry.body.trim() ? await renderMdx(entry.body) : null,
      })),
  );
  return (
    <main id="main-content" tabIndex={-1} className="main-content-target mx-auto min-h-[60vh] max-w-site px-page py-16 sm:py-24">
      <header className="max-w-reading">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Beyond work</p>
        <h1 className="mt-4 font-editorial text-5xl leading-tight sm:text-6xl">Life & interests</h1>
        <p className="mt-5 text-lg leading-8 text-muted">A personal space for selected interests and experiences beyond professional work.</p>
      </header>
      {entries.length === 0 ? (
        <section aria-label="Life and interests" className="editorial-wash mt-12 px-6 py-8 sm:px-10 sm:py-10">
          <EmptyCollection
            collection="life stories"
            description="This collection will grow when there are personal moments or interests worth sharing. No personal photos or stories have been published here yet."
          />
        </section>
      ) : (
        <section aria-label="Life and interests" className="editorial-wash mt-12 space-y-10 px-6 py-8 sm:px-10 sm:py-10">
          {entries.map((entry) => {
            const hasImages = Boolean(entry.metadata.images?.length);
            return (
            <article className={hasImages ? "grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10" : "max-w-reading"} key={entry.metadata.slug}>
              {entry.metadata.images?.length ? (
                <div className={entry.metadata.images.length === 1 ? "grid grid-cols-1" : "grid grid-cols-2 gap-3"}>
                  {entry.metadata.images.map((image, index) => (
                    <ImageFrame
                      alt={image.alt}
                      aspect={entry.metadata.images?.length === 1 ? "landscape" : "square"}
                      caption={image.caption}
                      credit={image.credit}
                      key={image.src + "-" + index}
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      src={image.src}
                    />
                  ))}
                </div>
              ) : null}
              <Card className="h-fit">
                <div className="flex flex-wrap items-center gap-3">
                  <time className="text-sm text-muted" dateTime={entry.metadata.date}>{formatDate(entry.metadata.date)}</time>
                  <Tag>{formatLabel(entry.metadata.type)}</Tag>
                  {entry.metadata.featured ? <Tag>Featured</Tag> : null}
                </div>
                <h2 className="mt-3 font-editorial text-2xl">{entry.metadata.title}</h2>
                <p className="mt-3 leading-7 text-muted">{entry.metadata.description}</p>
                {entry.metadata.tags?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">{entry.metadata.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
                ) : null}
                {entry.body ? <div className="content-body mt-5 border-t border-border pt-4 text-sm leading-7 text-muted">{entry.body}</div> : null}
              </Card>
            </article>
            );
          })}
        </section>
      )}
    </main>
  );
}
