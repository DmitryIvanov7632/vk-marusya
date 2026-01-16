import { z } from "zod";

export const translatedTextSchema = z.object({
    translatedText: z.string(),
});

export type TranslatedTextData = z.infer<typeof translatedTextSchema>