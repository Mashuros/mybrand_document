import type { Metadata } from "next";
import { CollectionIndex } from "@/components/content/collection-index";

export const metadata: Metadata = {
  title: "Projects | Duy Anh",
  description: "Projects, research, and experiments.",
};

export default function ProjectsPage() {
  return (
    <CollectionIndex
      description="Work and experiments across data, technology, business, and research."
      emptyDescription="Projects will be added when there is real work ready to share. Research belongs here as part of the project collection."
      label="Work & experiments"
      title="Projects"
    />
  );
}
