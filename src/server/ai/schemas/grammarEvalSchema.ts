import { z } from "zod";

export const grammarEvalResultSchema = z.object({
  is_correct: z.boolean(),
  grammar_feedback: z.string(),
  better_version: z.string(),
  score: z.number().min(1).max(10),
  errors: z.array(z.string()).default([]),
});

export type GrammarEvalResultRaw = z.infer<typeof grammarEvalResultSchema>;
