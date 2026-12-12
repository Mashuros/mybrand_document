import { z } from "zod";
import { imageSchema, sharedContentSchema } from "./shared.ts";

export const lifeSchema = sharedContentSchema.extend({
  type: z.enum(["interest", "experience", "gallery", "reflection"]),
  images: z.array(imageSchema).optional(),
}).strict();

export type LifeEntry = z.infer<typeof lifeSchema>;
