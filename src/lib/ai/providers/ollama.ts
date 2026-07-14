import { OpenAICompatibleProvider } from "@/lib/ai/providers/openaiCompatible";

const DEFAULT_MODEL = "llama3.2";
const DEFAULT_BASE_URL = "http://127.0.0.1:11434/v1";

/** Local Ollama via OpenAI-compatible API. No cloud quota. */
export class OllamaProvider extends OpenAICompatibleProvider {
  constructor(
    defaultModel = DEFAULT_MODEL,
    baseURL = process.env.OLLAMA_BASE_URL ?? DEFAULT_BASE_URL,
  ) {
    super({
      baseURL,
      // Ollama ignores the key but OpenAI-compatible clients often send one.
      apiKey: process.env.OLLAMA_API_KEY ?? "ollama",
      defaultModel,
      providerLabel: "Ollama",
    });
  }
}
