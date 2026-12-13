import { z } from "zod";
import { sharedContentSchema, slugSchema } from "./shared.ts";

export const thoughtSchema = sharedContentSchema.extend({
  format: z.enum(["journal", "article", "learning-note"]),
  relatedProjects: z.array(slugSchema).optional(),
}).strict();

export type Thought = z.infer<typeof thoughtSchema>;
