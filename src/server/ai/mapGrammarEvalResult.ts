import type { GrammarEvalResult } from "@/types/api/grammar";
import type { GrammarEvalResultRaw } from "@/server/ai/schemas/grammarEvalSchema";

export const mapGrammarEvalResult = (
  raw: GrammarEvalResultRaw,
): GrammarEvalResult => ({
  isCorrect: raw.is_correct,
  score: raw.score,
  grammarFeedback: raw.grammar_feedback,
  betterVersion: raw.better_version,
  errors: raw.errors,
});
