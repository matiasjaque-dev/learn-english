import { z } from "zod";

export const storyEvalResultSchema = z.object({
  is_correct: z.boolean(),
  explanation: z.string(),
  natural_version: z.string(),
});

export type StoryEvalResultRaw = z.infer<typeof storyEvalResultSchema>;
