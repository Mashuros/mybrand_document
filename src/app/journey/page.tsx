import type { Metadata } from "next";
import { CollectionIndex } from "@/components/content/collection-index";

export const metadata: Metadata = {
  title: "Journey | Duy Anh",
  description: "Milestones, experiences, and learning over time.",
};

export default function JourneyPage() {
  return (
    <CollectionIndex
      description="A considered record of experiences, changes in direction, and lessons over time."
      emptyDescription="Journey entries will be shared with the context of what happened, why it mattered, and what changed or was learned."
      label="Learning over time"
      title="Journey"
    />
  );
}
