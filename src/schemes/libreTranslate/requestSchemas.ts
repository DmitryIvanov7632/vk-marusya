import { z } from "zod";

export const translateSchema = z.object({
  q: z.string(),
  source: z.string().default('en').optional(),
  target: z.string().default('ru').optional(),
});

export type TranslateTextData = z.infer<typeof translateSchema>;