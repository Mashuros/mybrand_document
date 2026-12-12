import { EmptyCollection } from "@/components/content/empty-collection";
import { Card } from "@/components/ui/card";
import { StatusLabel, type ProjectStatus } from "@/components/ui/status-label";
import { Tag } from "@/components/ui/tag";

type CollectionIndexProps = {
  title: string;
  description: string;
  emptyDescription: string;
  label: string;
  entries: Array<{
    title: string;
    slug: string;
    date: string;
    description: string;
    tags?: string[];
    status?: ProjectStatus;
    categories?: string[];
    format?: string;
    type?: string;
  }>;
};

export function CollectionIndex({ title, description, emptyDescription, label, entries }: CollectionIndexProps) {
  return (
    <main className="mx-auto min-h-[60vh] max-w-site px-page py-16 sm:py-24">
      <header className="max-w-reading">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{label}</p>
        <h1 className="mt-4 font-editorial text-5xl leading-tight sm:text-6xl">{title}</h1>
        <p className="mt-5 text-lg leading-8 text-muted">{description}</p>
      </header>
      <section className="mt-12 border-t border-border pt-8" aria-label={`${title} entries`}>
        {entries.length === 0 ? (
          <div className="max-w-3xl">
            <EmptyCollection collection={title.toLowerCase()} description={emptyDescription} />
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {entries.map((entry) => (
              <Card className="flex h-full flex-col" key={entry.slug}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <time className="text-xs text-muted" dateTime={entry.date}>
                    {new Date(`${entry.date}T00:00:00Z`).toLocaleDateString("en", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      timeZone: "UTC",
                    })}
                  </time>
                  {entry.status ? <StatusLabel status={entry.status} /> : null}
                </div>
                <h2 className="mt-4 font-editorial text-2xl">{entry.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted">{entry.description}</p>
                {entry.format || entry.type || entry.categories?.length || entry.tags?.length ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {entry.format ? <Tag>{entry.format}</Tag> : null}
                    {entry.type ? <Tag>{entry.type}</Tag> : null}
                    {entry.categories?.map((category) => <Tag key={category}>{category}</Tag>)}
                    {entry.tags?.map((tag) => <Tag key={tag}>{tag}</Tag>)}
                  </div>
                ) : null}
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
