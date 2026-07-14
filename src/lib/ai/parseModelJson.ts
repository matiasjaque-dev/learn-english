import type { ZodType } from "zod";
import { AIValidationError } from "@/lib/ai/errors";

const JSON_BLOCK_REGEX = /```(?:json)?\s*([\s\S]*?)```/i;

const extractJsonString = (content: string): string => {
  const trimmed = content.trim();
  const blockMatch = trimmed.match(JSON_BLOCK_REGEX);

  if (blockMatch?.[1]) {
    return blockMatch[1].trim();
  }

  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");

  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }

  return trimmed;
};

export const parseModelJson = <T>(content: string, schema: ZodType<T>): T => {
  let parsed: unknown;

  try {
    parsed = JSON.parse(extractJsonString(content));
  } catch (error) {
    throw new AIValidationError("Model response is not valid JSON", error);
  }

  const result = schema.safeParse(parsed);

  if (!result.success) {
    throw new AIValidationError(
      "Model response does not match expected schema",
      result.error,
    );
  }

  return result.data;
};

export const JSON_RETRY_SUFFIX =
  "\n\nReturn ONLY a valid JSON object matching the required schema. No markdown, no extra text.";
