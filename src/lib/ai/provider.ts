import type { AICompletionRequest, AICompletionResponse } from "@/lib/ai/types";

export interface IAIProvider {
  complete(request: AICompletionRequest): Promise<AICompletionResponse>;
}
