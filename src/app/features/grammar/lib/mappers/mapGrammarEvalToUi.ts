import type { GrammarEvalResult } from "@/types/api/grammar";

export type GrammarEvalUiFeedback = {
  message: string;
  score?: number;
  betterVersion?: string;
  errors?: string[];
};

export const mapGrammarEvalToUi = (
  result: GrammarEvalResult,
): GrammarEvalUiFeedback => {
  if (result.isCorrect) {
    return {
      message: result.grammarFeedback || "¡Correcto! Buen trabajo.",
      score: result.score,
      betterVersion: result.betterVersion,
      errors: result.errors,
    };
  }

  const errorsText =
    result.errors.length > 0 ? ` Errores: ${result.errors.join("; ")}.` : "";

  return {
    message: `${result.grammarFeedback}${errorsText}`,
    score: result.score,
    betterVersion: result.betterVersion,
    errors: result.errors,
  };
};
