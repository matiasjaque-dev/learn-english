import { z } from "zod";

const tenseIdSchema = z.enum([
  "presentSimple",
  "presentContinuous",
  "pastSimple",
]);

const sentenceTypeSchema = z.enum(["question", "positive", "negative"]);

const exerciseModeSchema = z.enum(["free", "questionAnswer", "conversion"]);

export const grammarEvalRequestSchema = z.object({
  sentence: z.string().min(5).max(300),
  term: z.string().min(1).max(100),
  tense: tenseIdSchema,
  sentenceType: sentenceTypeSchema,
  mode: exerciseModeSchema,
  exercisePrompt: z.string().min(1).max(500),
});

export type GrammarEvalRequestInput = z.infer<typeof grammarEvalRequestSchema>;
