import { ApiError, GoogleGenAI } from "@google/genai";
import { AIProviderError, AITimeoutError } from "@/lib/ai/errors";
import type { IAIProvider } from "@/lib/ai/provider";
import type { AICompletionRequest, AICompletionResponse } from "@/lib/ai/types";

const DEFAULT_MODEL = "gemini-2.5-flash";

export class GeminiProvider implements IAIProvider {
  private readonly client: GoogleGenAI;
  private readonly defaultModel: string;

  constructor(apiKey: string, defaultModel = DEFAULT_MODEL) {
    this.client = new GoogleGenAI({ apiKey });
    this.defaultModel = defaultModel;
  }

  async complete(request: AICompletionRequest): Promise<AICompletionResponse> {
    const model = request.model ?? this.defaultModel;

    try {
      const response = await this.client.models.generateContent({
        model,
        contents: request.user,
        config: {
          systemInstruction: request.system,
          temperature: request.temperature ?? 0.2,
          maxOutputTokens: request.maxTokens ?? 1024,
          responseMimeType: "application/json",
        },
      });

      const content = response.text?.trim();

      if (!content) {
        throw new AIProviderError(
          "Gemini returned an empty response (check model name and API key)",
        );
      }

      return {
        content,
        model,
        usage: response.usageMetadata
          ? {
              promptTokens: response.usageMetadata.promptTokenCount ?? 0,
              completionTokens:
                response.usageMetadata.candidatesTokenCount ?? 0,
            }
          : undefined,
      };
    } catch (error) {
      if (error instanceof AIProviderError) {
        throw error;
      }

      if (isTimeoutError(error)) {
        throw new AITimeoutError(undefined, error);
      }

      const status = getErrorStatus(error);
      throw new AIProviderError(getProviderMessage(error, status), error, status);
    }
  }
}

const isTimeoutError = (error: unknown): boolean => {
  if (typeof error !== "object" || error === null) return false;
  const record = error as Record<string, unknown>;
  const message =
    typeof record.message === "string" ? record.message.toLowerCase() : "";
  return (
    record.name === "AbortError" ||
    message.includes("timeout") ||
    message.includes("timed out")
  );
};

const getErrorStatus = (error: unknown): number | undefined => {
  if (error instanceof ApiError) {
    return error.status;
  }

  if (typeof error !== "object" || error === null) return undefined;
  const record = error as Record<string, unknown>;

  if (typeof record.status === "number") return record.status;
  if (typeof record.statusCode === "number") return record.statusCode;
  if (typeof record.code === "number") return record.code;

  return undefined;
};

const getProviderMessage = (
  error: unknown,
  status: number | undefined,
): string => {
  const rawMessage = getRawErrorMessage(error);

  if (status === 401 || status === 403) {
    return "Gemini authentication failed. Check GEMINI_API_KEY and AI Studio project permissions.";
  }

  if (status === 429) {
    if (
      rawMessage.toLowerCase().includes("prepayment") ||
      rawMessage.toLowerCase().includes("credits are depleted")
    ) {
      return "Gemini prepaid credits are depleted. Top up or enable billing in AI Studio: https://aistudio.google.com/";
    }

    if (rawMessage.includes("limit: 0")) {
      return "Gemini free tier quota is 0 for this project/account. Check AI Studio → Límite de frecuencia, or enable billing with a valid payment method.";
    }

    return `Gemini rate limit or quota exceeded.${rawMessage ? ` Details: ${rawMessage}` : ""}`;
  }

  if (status === 404) {
    return "Gemini model not found. Check GEMINI_MODEL in .env.local.";
  }

  if (rawMessage) {
    return `Gemini request failed: ${rawMessage}`;
  }

  return "AI provider request failed";
};

const getRawErrorMessage = (error: unknown): string => {
  if (error instanceof ApiError && error.message) {
    try {
      const parsed = JSON.parse(error.message) as {
        error?: { message?: string };
      };
      if (parsed.error?.message) {
        return parsed.error.message;
      }
    } catch {
      return error.message;
    }

    return error.message;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    typeof (error as { message?: unknown }).message === "string"
  ) {
    return (error as { message: string }).message;
  }

  return "";
};
