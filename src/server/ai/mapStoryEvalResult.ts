import type { StoryEvalResult } from "@/types/api/story";
import type { StoryEvalResultRaw } from "@/server/ai/schemas/storyEvalSchema";

export const mapStoryEvalResult = (
  raw: StoryEvalResultRaw,
): StoryEvalResult => ({
  isCorrect: raw.is_correct,
  explanation: raw.explanation,
  naturalVersion: raw.natural_version,
});
