import type { Metadata } from "next";
import { ProjectExplorer } from "@/components/projects/project-explorer";
import { getProjects } from "@/lib/content/loader";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Projects | Duy Anh",
  description: "Projects, research, and experiments.",
  pathname: "/projects",
});

export default function ProjectsPage() {
  const projects = getProjects().map(({ metadata }) => metadata);
  return (
    <main id="main-content" tabIndex={-1} className="main-content-target mx-auto min-h-[60vh] max-w-site px-page py-16 sm:py-24">
      <header className="max-w-reading">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Work & experiments</p>
        <h1 className="mt-4 font-editorial text-5xl leading-tight sm:text-6xl">Projects</h1>
        <p className="mt-5 text-lg leading-8 text-muted">Work and experiments across data, technology, business, and research.</p>
      </header>
      <section aria-label="Project collection" className="editorial-wash mt-12 px-6 py-8 sm:mt-16 sm:px-10 sm:py-10">
        <ProjectExplorer projects={projects} />
      </section>
    </main>
  );
}
