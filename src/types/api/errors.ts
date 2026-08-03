export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "AI_PROVIDER_ERROR"
  | "AI_RESPONSE_INVALID"
  | "INTERNAL_ERROR";

export type ApiErrorResponse = {
  error: {
    code: ApiErrorCode;
    message: string;
  };
};

export class GrammarEvalClientError extends Error {
  constructor(
    message: string,
    readonly code: ApiErrorCode,
    readonly statusCode?: number,
  ) {
    super(message);
    this.name = "GrammarEvalClientError";
  }
}

export class StoryEvalClientError extends Error {
  constructor(
    message: string,
    readonly code: ApiErrorCode,
    readonly statusCode?: number,
  ) {
    super(message);
    this.name = "StoryEvalClientError";
  }
}

export const isApiErrorResponse = (data: unknown): data is ApiErrorResponse => {
  if (typeof data !== "object" || data === null) return false;
  const record = data as Record<string, unknown>;
  const error = record.error;
  if (typeof error !== "object" || error === null) return false;
  const errorRecord = error as Record<string, unknown>;
  return (
    typeof errorRecord.code === "string" &&
    typeof errorRecord.message === "string"
  );
};
