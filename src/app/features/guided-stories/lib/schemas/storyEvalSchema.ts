import { z } from "zod";

export const storyEvalRequestSchema = z.object({
  storyTitle: z.string().min(1).max(120),
  question: z.string().min(1).max(400),
  userResponse: z.string().min(3).max(800),
});

export type StoryEvalRequestInput = z.infer<typeof storyEvalRequestSchema>;
