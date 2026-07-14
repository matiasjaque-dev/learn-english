import { AIProviderError } from "@/lib/ai/errors";
import type { IAIProvider } from "@/lib/ai/provider";
import { GeminiProvider } from "@/lib/ai/providers/gemini";
import { GroqProvider } from "@/lib/ai/providers/groq";
import { OllamaProvider } from "@/lib/ai/providers/ollama";
import { OpenAIProvider } from "@/lib/ai/providers/openai";
import { OpenRouterProvider } from "@/lib/ai/providers/openrouter";

export const createProvider = (): IAIProvider => {
  const providerName = process.env.AI_PROVIDER ?? "groq";

  if (providerName === "groq") {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      throw new AIProviderError("GROQ_API_KEY is not configured");
    }

    const model = process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile";
    return new GroqProvider(apiKey, model);
  }

  if (providerName === "openrouter") {
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      throw new AIProviderError("OPENROUTER_API_KEY is not configured");
    }

    const model =
      process.env.OPENROUTER_MODEL ??
      "meta-llama/llama-3.3-70b-instruct:free";
    return new OpenRouterProvider(apiKey, model);
  }

  if (providerName === "ollama") {
    const model = process.env.OLLAMA_MODEL ?? "llama3.2";
    return new OllamaProvider(model);
  }

  if (providerName === "gemini") {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new AIProviderError("GEMINI_API_KEY is not configured");
    }

    const model = process.env.GEMINI_MODEL ?? "gemini-2.0-flash";
    return new GeminiProvider(apiKey, model);
  }

  if (providerName === "openai") {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new AIProviderError("OPENAI_API_KEY is not configured");
    }

    const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";
    return new OpenAIProvider(apiKey, model);
  }

  throw new AIProviderError(`Unsupported AI provider: ${providerName}`);
};
