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
import { mapStoryEvalResult } from "@/server/ai/mapStoryEvalResult";
import { buildStoryEvalPrompt } from "@/server/ai/prompts/storyEvalPrompt";
import { storyEvalResultSchema } from "@/server/ai/schemas/storyEvalSchema";
import type { StoryEvalRequestInput } from "@/app/features/guided-stories/lib/schemas/storyEvalSchema";
import type { StoryEvalResult } from "@/types/api/story";

export class StoryEvaluationServiceError extends Error {
  constructor(
    message: string,
    readonly code: "AI_PROVIDER_ERROR" | "AI_RESPONSE_INVALID" | "INTERNAL_ERROR",
    readonly statusCode: number,
    readonly cause?: unknown,
  ) {
    super(message);
    this.name = "StoryEvaluationServiceError";
  }
}

export const evaluateStoryAnswer = async (
  request: StoryEvalRequestInput,
): Promise<StoryEvalResult> => {
  try {
    const provider = createProvider();
    const { system, user } = buildStoryEvalPrompt(request);
    const response = await provider.complete({ system, user });

    try {
      const raw = parseModelJson(response.content, storyEvalResultSchema);
      return mapStoryEvalResult(raw);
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
          storyEvalResultSchema,
        );
        return mapStoryEvalResult(raw);
      } catch (retryError) {
        throw new StoryEvaluationServiceError(
          "AI response is invalid after retry",
          "AI_RESPONSE_INVALID",
          502,
          retryError,
        );
      }
    }
  } catch (error) {
    if (error instanceof StoryEvaluationServiceError) {
      throw error;
    }

    if (isAIValidationError(error)) {
      throw new StoryEvaluationServiceError(
        "AI response is invalid",
        "AI_RESPONSE_INVALID",
        502,
        error,
      );
    }

    if (isAIProviderError(error) || error instanceof AIProviderError) {
      throw new StoryEvaluationServiceError(
        error.message,
        "AI_PROVIDER_ERROR",
        503,
        error,
      );
    }

    throw new StoryEvaluationServiceError(
      "Unexpected story evaluation error",
      "INTERNAL_ERROR",
      500,
      error,
    );
  }
};
