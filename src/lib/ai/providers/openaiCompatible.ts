import { isAxiosError } from "axios";
import { aiHttpClient } from "@/lib/ai/client";
import { AIProviderError, AITimeoutError } from "@/lib/ai/errors";
import type { IAIProvider } from "@/lib/ai/provider";
import type { AICompletionRequest, AICompletionResponse } from "@/lib/ai/types";

type OpenAIChatResponse = {
  model: string;
  choices: Array<{
    message: {
      content: string | null;
    };
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
  };
};

export type OpenAICompatibleProviderOptions = {
  baseURL: string;
  apiKey: string;
  defaultModel: string;
  providerLabel?: string;
  extraHeaders?: Record<string, string>;
};

export class OpenAICompatibleProvider implements IAIProvider {
  private readonly baseURL: string;
  private readonly apiKey: string;
  private readonly defaultModel: string;
  private readonly providerLabel: string;
  private readonly extraHeaders: Record<string, string>;

  constructor(options: OpenAICompatibleProviderOptions) {
    this.baseURL = options.baseURL.replace(/\/$/, "");
    this.apiKey = options.apiKey;
    this.defaultModel = options.defaultModel;
    this.providerLabel = options.providerLabel ?? "OpenAI-compatible";
    this.extraHeaders = options.extraHeaders ?? {};
  }

  async complete(request: AICompletionRequest): Promise<AICompletionResponse> {
    const model = request.model ?? this.defaultModel;
    const url = `${this.baseURL}/chat/completions`;

    try {
      const { data } = await aiHttpClient.post<OpenAIChatResponse>(
        url,
        {
          model,
          temperature: request.temperature ?? 0.2,
          max_tokens: request.maxTokens ?? 512,
          messages: [
            { role: "system", content: request.system },
            { role: "user", content: request.user },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            ...this.extraHeaders,
          },
        },
      );

      const content = data.choices[0]?.message?.content;

      if (!content) {
        throw new AIProviderError(
          `${this.providerLabel} returned an empty response`,
        );
      }

      return {
        content,
        model: data.model || model,
        usage: data.usage
          ? {
              promptTokens: data.usage.prompt_tokens,
              completionTokens: data.usage.completion_tokens,
            }
          : undefined,
      };
    } catch (error) {
      if (error instanceof AIProviderError) {
        throw error;
      }

      if (isAxiosError(error)) {
        if (error.code === "ECONNABORTED") {
          throw new AITimeoutError(undefined, error);
        }

        if (error.code === "ECONNREFUSED") {
          throw new AIProviderError(
            `${this.providerLabel} is not reachable at ${this.baseURL}. Is the service running?`,
            error,
          );
        }

        const status = error.response?.status;
        const responseMessage = extractErrorMessage(error.response?.data);
        const message = getCompatibleProviderMessage(
          this.providerLabel,
          status,
          responseMessage,
        );

        throw new AIProviderError(message, error, status);
      }

      throw new AIProviderError(
        `Unexpected ${this.providerLabel} provider error`,
        error,
      );
    }
  }
}

const extractErrorMessage = (data: unknown): string => {
  if (typeof data !== "object" || data === null) return "";

  const record = data as Record<string, unknown>;
  const error = record.error;

  if (typeof error === "string") return error;

  if (typeof error === "object" && error !== null) {
    const errorRecord = error as Record<string, unknown>;
    if (typeof errorRecord.message === "string") {
      return errorRecord.message;
    }
  }

  if (typeof record.message === "string") {
    return record.message;
  }

  return "";
};

const getCompatibleProviderMessage = (
  providerLabel: string,
  status: number | undefined,
  responseMessage: string,
): string => {
  if (status === 401 || status === 403) {
    return `${providerLabel} authentication failed. Check the API key in .env.local.`;
  }

  if (status === 429) {
    return `${providerLabel} rate limit or quota exceeded.${
      responseMessage ? ` Details: ${responseMessage}` : ""
    }`;
  }

  if (status === 404) {
    return `${providerLabel} model or endpoint not found. Check model name and base URL.`;
  }

  if (responseMessage) {
    return `${providerLabel} request failed: ${responseMessage}`;
  }

  return `${providerLabel} provider request failed`;
};
