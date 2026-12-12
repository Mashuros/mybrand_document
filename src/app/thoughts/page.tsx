import type { Metadata } from "next";
import { CollectionIndex } from "@/components/content/collection-index";
import { getThoughts } from "@/lib/content/loader";

export const metadata: Metadata = {
  title: "Thoughts | Duy Anh",
  description: "Writing, reflections, and learning notes.",
};

export default function ThoughtsPage() {
  const entries = getThoughts().map(({ metadata }) => metadata);
  return (
    <CollectionIndex
      description="A space for reflections, articles, and notes gathered through learning."
      emptyDescription="Writing will appear here as ideas and learning notes are ready to share."
      entries={entries}
      label="Notes & perspectives"
      title="Thoughts"
    />
  );
}
