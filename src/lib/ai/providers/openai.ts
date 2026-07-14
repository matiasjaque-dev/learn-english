import {
  OpenAICompatibleProvider,
  type OpenAICompatibleProviderOptions,
} from "@/lib/ai/providers/openaiCompatible";

const DEFAULT_MODEL = "gpt-4o-mini";
const DEFAULT_BASE_URL = "https://api.openai.com/v1";

export class OpenAIProvider extends OpenAICompatibleProvider {
  constructor(
    apiKey: string,
    defaultModel = DEFAULT_MODEL,
    options?: Partial<
      Pick<OpenAICompatibleProviderOptions, "baseURL" | "extraHeaders">
    >,
  ) {
    super({
      baseURL: options?.baseURL ?? DEFAULT_BASE_URL,
      apiKey,
      defaultModel,
      providerLabel: "OpenAI",
      extraHeaders: options?.extraHeaders,
    });
  }
}
