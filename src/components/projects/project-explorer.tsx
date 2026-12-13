"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { StatusLabel } from "@/components/ui/status-label";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/schemas/content/project";
import { filterByAnyCategory, formatDate, formatLabel } from "@/lib/content/presentation";
import { useAnalytics } from "@/components/analytics/analytics-provider";

type ProjectCardData = Pick<
  Project,
  "title" | "slug" | "date" | "description" | "status" | "primaryCategory" | "categories" | "tags" | "categoryHighlights"
>;

const categories: Project["primaryCategory"][] = [
  "data-analytics",
  "technology-ai",
  "business-operations",
  "research",
  "other-experiments",
];

export function ProjectExplorer({ projects }: { projects: ProjectCardData[] }) {
  const { track } = useAnalytics();
  const [selectedCategories, setSelectedCategories] = useState<Project["primaryCategory"][]>([]);
  const filteredProjects = useMemo(
    () => filterByAnyCategory(projects, selectedCategories),
    [projects, selectedCategories],
  );

  function toggleCategory(category: Project["primaryCategory"]) {
    setSelectedCategories((selected) =>
      selected.includes(category) ? selected.filter((item) => item !== category) : [...selected, category],
    );
    track({ name: "project_category_filter", parameters: { category } });
  }

  if (projects.length === 0) {
    return (
      <div className="max-w-3xl">
        <p className="font-editorial text-2xl">No projects published yet.</p>
        <p className="mt-3 leading-7 text-muted">Projects and research will appear here when there is work ready to share.</p>
      </div>
    );
  }

  return (
    <div>
      <fieldset className="mb-8 border-b border-border pb-6">
        <legend className="mb-3 text-sm font-semibold">Filter by category</legend>
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          {categories.map((category) => (
            <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg py-2 text-sm text-muted transition-colors hover:text-foreground" key={category}>
              <input
                checked={selectedCategories.includes(category)}
                className="size-4 accent-[var(--accent-emphasis)] focus-visible:outline-offset-4"
                onChange={() => toggleCategory(category)}
                type="checkbox"
              />
              {formatLabel(category)}
            </label>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 text-xs text-muted">
          {selectedCategories.length === 0
            ? "Showing all " + projects.length + " projects."
            : "Showing " + filteredProjects.length + " of " + projects.length + " projects matching any selected category."}
        </p>
      </fieldset>

      {filteredProjects.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <Card className="flex h-full flex-col" key={project.slug}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <time className="text-xs text-muted" dateTime={project.date}>{formatDate(project.date)}</time>
                <StatusLabel status={project.status} />
              </div>
              <h2 className="mt-4 font-editorial text-2xl">
                <Link className="rounded-sm decoration-accent underline-offset-4 hover:underline" href={"/projects/" + project.slug}>{project.title}</Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.categories.map((category) => (
                  <Tag className={category === project.primaryCategory ? "border-accent text-foreground" : ""} key={category}>
                    {formatLabel(category)}{category === project.primaryCategory ? " · Primary" : ""}
                  </Tag>
                ))}
                {project.tags?.map((tag) => <Tag key={tag}>{tag}</Tag>)}
              </div>
              {project.categoryHighlights?.length ? (
                <ul aria-label="Category contributions" className="mt-5 space-y-2 border-t border-border pt-4 text-sm leading-6 text-muted">
                  {project.categoryHighlights.map((highlight) => (
                    <li key={highlight.category}>
                      <span className="font-semibold text-foreground">{formatLabel(highlight.category)}:</span> {highlight.contribution}
                    </li>
                  ))}
                </ul>
              ) : null}
              <Link className="mt-5 inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-foreground underline decoration-accent underline-offset-4" href={"/projects/" + project.slug}>
                Read project <span className="ml-2" aria-hidden="true">→</span>
              </Link>
            </Card>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-border px-6 py-8 text-muted" role="status">
          No projects match these categories. Clear a selection to see more.
        </p>
      )}
      {selectedCategories.length > 0 ? (
        <button className="mt-5 inline-flex min-h-11 items-center rounded-lg text-sm font-semibold underline decoration-accent underline-offset-4" onClick={() => setSelectedCategories([])} type="button">
          Clear category filters
        </button>
      ) : null}
    </div>
  );
}
