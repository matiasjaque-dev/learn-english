import "server-only";

import { createProvider } from "@/lib/ai/createProvider";
import {
  AIProviderError,
  isAIProviderError,
  isAIValidationError,
} from "@/lib/ai/errors";
import {
  JSON_RETRY_SUFFIX,
  parseModelJson,
} from "@/lib/ai/parseModelJson";
import { mapGrammarEvalResult } from "@/server/ai/mapGrammarEvalResult";
import { buildGrammarEvalPrompt } from "@/server/ai/prompts/grammarEvalPrompt";
import { grammarEvalResultSchema } from "@/server/ai/schemas/grammarEvalSchema";
import type { GrammarEvalRequestInput } from "@/app/features/grammar/lib/schemas/grammarEvalSchema";
import type { GrammarEvalResult } from "@/types/api/grammar";

export class GrammarEvaluationServiceError extends Error {
  constructor(
    message: string,
    readonly code: "AI_PROVIDER_ERROR" | "AI_RESPONSE_INVALID" | "INTERNAL_ERROR",
    readonly statusCode: number,
    readonly cause?: unknown,
  ) {
    super(message);
    this.name = "GrammarEvaluationServiceError";
  }
}

export const evaluateGrammarSentence = async (
  request: GrammarEvalRequestInput,
): Promise<GrammarEvalResult> => {
  try {
    const provider = createProvider();
    const { system, user } = buildGrammarEvalPrompt(request);
    const response = await provider.complete({ system, user });

    try {
      const raw = parseModelJson(response.content, grammarEvalResultSchema);
      return mapGrammarEvalResult(raw);
    } catch (firstError) {
      if (!isAIValidationError(firstError)) {
        throw firstError;
      }

      const retryResponse = await provider.complete({
        system,
        user: user + JSON_RETRY_SUFFIX,
      });

      try {
        const raw = parseModelJson(
          retryResponse.content,
          grammarEvalResultSchema,
        );
        return mapGrammarEvalResult(raw);
      } catch (retryError) {
        throw new GrammarEvaluationServiceError(
          "AI response is invalid after retry",
          "AI_RESPONSE_INVALID",
          502,
          retryError,
        );
      }
    }
  } catch (error) {
    if (error instanceof GrammarEvaluationServiceError) {
      throw error;
    }

    if (isAIValidationError(error)) {
      throw new GrammarEvaluationServiceError(
        "AI response is invalid",
        "AI_RESPONSE_INVALID",
        502,
        error,
      );
    }

    if (isAIProviderError(error) || error instanceof AIProviderError) {
      throw new GrammarEvaluationServiceError(
        error.message,
        "AI_PROVIDER_ERROR",
        503,
        error,
      );
    }

    throw new GrammarEvaluationServiceError(
      "Unexpected grammar evaluation error",
      "INTERNAL_ERROR",
      500,
      error,
    );
  }
};
