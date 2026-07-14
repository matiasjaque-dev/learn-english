export class AIProviderError extends Error {
  readonly code = "AI_PROVIDER_ERROR" as const;

  constructor(
    message: string,
    readonly cause?: unknown,
    readonly statusCode?: number,
  ) {
    super(message);
    this.name = "AIProviderError";
  }
}

export class AITimeoutError extends AIProviderError {
  constructor(message = "AI request timed out", cause?: unknown) {
    super(message, cause);
    this.name = "AITimeoutError";
  }
}

export class AIValidationError extends Error {
  readonly code = "AI_RESPONSE_INVALID" as const;

  constructor(
    message: string,
    readonly cause?: unknown,
  ) {
    super(message);
    this.name = "AIValidationError";
  }
}

export const isAIProviderError = (error: unknown): error is AIProviderError =>
  error instanceof AIProviderError;

export const isAIValidationError = (error: unknown): error is AIValidationError =>
  error instanceof AIValidationError;
