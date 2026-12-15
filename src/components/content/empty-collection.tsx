import Link from "next/link";

type EmptyCollectionProps = {
  collection: string;
  description: string;
  href?: string;
};

export function EmptyCollection({ collection, description, href }: EmptyCollectionProps) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-surface/70 px-5 py-7 sm:px-7">
      <p className="font-editorial text-xl">Nothing published here yet.</p>
      <p className="mt-2 max-w-prose text-sm leading-6 text-muted">{description}</p>
      {href ? (
        <Link
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-foreground underline text-accent-emphasis decoration-accent underline-offset-4 transition-colors hover:text-muted"
          href={href}
        >
          Explore {collection}
          <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </div>
  );
}
