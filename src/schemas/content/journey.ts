import { z } from "zod";
import { sharedContentSchema, slugSchema } from "./shared.ts";

export const journeySchema = sharedContentSchema.extend({
  type: z.enum(["education", "career", "achievement", "milestone", "experience"]),
  organization: z.string().trim().min(1).optional(),
  relatedProjects: z.array(slugSchema).optional(),
}).strict();

export type JourneyEntry = z.infer<typeof journeySchema>;
