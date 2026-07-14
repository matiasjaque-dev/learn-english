import { OpenAICompatibleProvider } from "@/lib/ai/providers/openaiCompatible";

const DEFAULT_MODEL = "meta-llama/llama-3.3-70b-instruct:free";
const DEFAULT_BASE_URL = "https://openrouter.ai/api/v1";

export class OpenRouterProvider extends OpenAICompatibleProvider {
  constructor(apiKey: string, defaultModel = DEFAULT_MODEL) {
    super({
      baseURL: DEFAULT_BASE_URL,
      apiKey,
      defaultModel,
      providerLabel: "OpenRouter",
      extraHeaders: {
        "HTTP-Referer":
          process.env.OPENROUTER_HTTP_REFERER ?? "http://localhost:3000",
        "X-Title": process.env.OPENROUTER_APP_TITLE ?? "LingoCoach AI",
      },
    });
  }
}
