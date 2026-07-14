import { OpenAICompatibleProvider } from "@/lib/ai/providers/openaiCompatible";

const DEFAULT_MODEL = "llama-3.3-70b-versatile";
const DEFAULT_BASE_URL = "https://api.groq.com/openai/v1";

export class GroqProvider extends OpenAICompatibleProvider {
  constructor(apiKey: string, defaultModel = DEFAULT_MODEL) {
    super({
      baseURL: DEFAULT_BASE_URL,
      apiKey,
      defaultModel,
      providerLabel: "Groq",
    });
  }
}
