import { z } from "zod";
import { journeySchema } from "./journey.ts";
import { lifeSchema } from "./life.ts";
import { projectSchema } from "./project.ts";
import { thoughtSchema } from "./thought.ts";

export const collectionSchemas = {
  projects: projectSchema,
  thoughts: thoughtSchema,
  journey: journeySchema,
  life: lifeSchema,
} as const;

export type ContentCollection = keyof typeof collectionSchemas;
export type CollectionMetadata<C extends ContentCollection> = z.infer<(typeof collectionSchemas)[C]>;
export type ContentMetadata = CollectionMetadata<ContentCollection>;
