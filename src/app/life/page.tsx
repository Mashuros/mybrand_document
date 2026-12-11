import type { Metadata } from "next";
import { CollectionIndex } from "@/components/content/collection-index";

export const metadata: Metadata = {
  title: "Life | Duy Anh",
  description: "Selected interests and experiences beyond work.",
};

export default function LifePage() {
  return (
    <CollectionIndex
      description="A personal space for selected interests and experiences beyond professional work."
      emptyDescription="This collection will grow when there are personal moments or interests worth sharing. No personal photos or stories have been published here yet."
      label="Beyond work"
      title="Life & interests"
    />
  );
}
