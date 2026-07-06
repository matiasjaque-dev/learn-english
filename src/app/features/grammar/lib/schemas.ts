import { z } from "zod";

export const meaningSchema = z.object({
  meaning: z
    .string()
    .min(1, "Escribe el significado en español.")
    .max(100, "El significado es demasiado largo."),
});

export const sentenceSchema = z.object({
  sentence: z
    .string()
    .min(5, "La oración es demasiado corta.")
    .max(300, "La oración es demasiado larga."),
});

export type MeaningFormValues = z.infer<typeof meaningSchema>;
export type SentenceFormValues = z.infer<typeof sentenceSchema>;
