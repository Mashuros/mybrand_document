"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import type { Thought } from "@/schemas/content/thought";
import { formatDate, formatLabel } from "@/lib/content/presentation";

type ThoughtCardData = Omit<Pick<Thought, "title" | "slug" | "date" | "description" | "format" | "tags" | "relatedProjects">, "relatedProjects"> & {
  relatedProjects?: Array<{ slug: string; title: string }>;
};
const formats: Array<Thought["format"] | "all"> = ["all", "journal", "article", "learning-note"];

export function ThoughtExplorer({ thoughts }: { thoughts: ThoughtCardData[] }) {
  const [format, setFormat] = useState<(typeof formats)[number]>("all");
  const visibleThoughts = useMemo(
    () => thoughts.filter((thought) => format === "all" || thought.format === format),
    [thoughts, format],
  );

  if (thoughts.length === 0) {
    return (
      <div className="max-w-3xl">
        <p className="font-editorial text-2xl">No thoughts published yet.</p>
        <p className="mt-3 leading-7 text-muted">Writing will appear here as ideas and learning notes are ready to share.</p>
      </div>
    );
  }

  return (
    <div>
      <div aria-label="Filter thoughts by format" className="mb-8 flex flex-wrap gap-2" role="group">
        {formats.map((item) => (
          <button
            aria-pressed={format === item}
            className={"inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors " + (format === item ? "border-accent bg-accent-soft text-foreground" : "border-border bg-surface text-muted hover:text-foreground")}
            key={item}
            onClick={() => setFormat(item)}
            type="button"
          >
            {item === "all" ? "All formats" : formatLabel(item)}
          </button>
        ))}
        <p aria-live="polite" className="sr-only">
          Showing {visibleThoughts.length} of {thoughts.length} thoughts.
        </p>
      </div>

      {visibleThoughts.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {visibleThoughts.map((thought) => (
            <Card className="flex h-full flex-col" key={thought.slug}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <time className="text-xs text-muted" dateTime={thought.date}>{formatDate(thought.date)}</time>
                <Tag>{formatLabel(thought.format)}</Tag>
              </div>
              <h2 className="mt-4 font-editorial text-2xl">
                <Link className="rounded-sm text-accent-emphasis decoration-accent underline-offset-4 hover:underline" href={"/thoughts/" + thought.slug}>{thought.title}</Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted">{thought.description}</p>
              {thought.tags?.length ? <div className="mt-5 flex flex-wrap gap-2">{thought.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div> : null}
              {thought.relatedProjects?.length ? (
                <p className="mt-5 border-t border-border pt-4 text-xs text-muted">
                  Related project{thought.relatedProjects.length === 1 ? "" : "s"}: {thought.relatedProjects.map((project, index) => (
                    <span key={project.slug}>{index > 0 ? ", " : ""}<Link className="font-medium text-foreground underline text-accent-emphasis decoration-accent underline-offset-4" href={"/projects/" + project.slug}>{project.title}</Link></span>
                  ))}
                </p>
              ) : null}
              <Link className="mt-5 inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-foreground underline text-accent-emphasis decoration-accent underline-offset-4" href={"/thoughts/" + thought.slug}>
                Read thought <span className="ml-2" aria-hidden="true">→</span>
              </Link>
            </Card>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-border px-6 py-8 text-muted" role="status">
          No thoughts are published in this format yet.
        </p>
      )}
    </div>
  );
}
