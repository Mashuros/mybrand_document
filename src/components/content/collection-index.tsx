import { EmptyCollection } from "@/components/content/empty-collection";

type CollectionIndexProps = {
  title: string;
  description: string;
  emptyDescription: string;
  label: string;
};

export function CollectionIndex({ title, description, emptyDescription, label }: CollectionIndexProps) {
  return (
    <main className="mx-auto min-h-[60vh] max-w-site px-page py-16 sm:py-24">
      <header className="max-w-reading">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{label}</p>
        <h1 className="mt-4 font-editorial text-5xl leading-tight sm:text-6xl">{title}</h1>
        <p className="mt-5 text-lg leading-8 text-muted">{description}</p>
      </header>
      <section className="mt-12 max-w-3xl border-t border-border pt-8" aria-label={`${title} entries`}>
        <EmptyCollection collection={title.toLowerCase()} description={emptyDescription} />
      </section>
    </main>
  );
}
