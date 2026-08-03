import axios, { isAxiosError } from "axios";
import {
  StoryEvalClientError,
  isApiErrorResponse,
} from "@/types/api/errors";
import type {
  StoryEvalRequest,
  StoryEvalResponse,
} from "@/types/api/story";

const storyApiClient = axios.create({
  timeout: 20_000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const evaluateStoryAnswer = async (
  request: StoryEvalRequest,
): Promise<StoryEvalResponse> => {
  try {
    const { data } = await storyApiClient.post<StoryEvalResponse>(
      "/api/guided-stories/evaluate",
      request,
    );
    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      const responseData = error.response?.data;

      if (isApiErrorResponse(responseData)) {
        throw new StoryEvalClientError(
          responseData.error.message,
          responseData.error.code,
          error.response?.status,
        );
      }

      if (error.code === "ECONNABORTED") {
        throw new StoryEvalClientError(
          "No pudimos evaluar tu respuesta. Inténtalo de nuevo.",
          "AI_PROVIDER_ERROR",
        );
      }
    }

    throw new StoryEvalClientError(
      "No pudimos evaluar tu respuesta. Inténtalo de nuevo.",
      "INTERNAL_ERROR",
    );
  }
};
