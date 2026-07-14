import axios, { isAxiosError } from "axios";
import {
  GrammarEvalClientError,
  isApiErrorResponse,
} from "@/types/api/errors";
import type {
  GrammarEvalRequest,
  GrammarEvalResponse,
} from "@/types/api/grammar";

const grammarApiClient = axios.create({
  timeout: 20_000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const evaluateGrammarSentence = async (
  request: GrammarEvalRequest,
): Promise<GrammarEvalResponse> => {
  try {
    const { data } = await grammarApiClient.post<GrammarEvalResponse>(
      "/api/grammar/evaluate",
      request,
    );
    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      const responseData = error.response?.data;

      if (isApiErrorResponse(responseData)) {
        throw new GrammarEvalClientError(
          responseData.error.message,
          responseData.error.code,
          error.response?.status,
        );
      }

      if (error.code === "ECONNABORTED") {
        throw new GrammarEvalClientError(
          "No pudimos evaluar tu oración. Inténtalo de nuevo.",
          "AI_PROVIDER_ERROR",
        );
      }
    }

    throw new GrammarEvalClientError(
      "No pudimos evaluar tu oración. Inténtalo de nuevo.",
      "INTERNAL_ERROR",
    );
  }
};
