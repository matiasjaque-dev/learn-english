import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { grammarEvalRequestSchema } from "@/app/features/grammar/lib/schemas/grammarEvalSchema";
import { sanitizeUserText } from "@/lib/security/sanitizeUserText";
import {
  evaluateGrammarSentence,
  GrammarEvaluationServiceError,
} from "@/server/ai/grammarEvaluationService";
import type { ApiErrorResponse } from "@/types/api/errors";

const isDev = process.env.NODE_ENV === "development";

const validationErrorResponse = (message: string): NextResponse<ApiErrorResponse> =>
  NextResponse.json(
    {
      error: {
        code: "VALIDATION_ERROR",
        message,
      },
    },
    { status: 400 },
  );

const getPublicMessage = (error: GrammarEvaluationServiceError): string => {
  if (error.code === "AI_RESPONSE_INVALID") {
    return "La evaluación no fue válida. Inténtalo de nuevo.";
  }

  if (error.code === "INTERNAL_ERROR") {
    return "Error interno del servidor.";
  }

  if (isDev && error.message) {
    return error.message;
  }

  if (error.message.includes("authentication")) {
    return "Error de autenticación con Gemini. Revisa GEMINI_API_KEY en .env.local.";
  }

  if (error.message.includes("GROQ_API_KEY is not configured")) {
    return "Falta GROQ_API_KEY en .env.local. Crea una key gratis en https://console.groq.com/keys y reinicia el servidor.";
  }

  if (error.message.includes("OPENROUTER_API_KEY is not configured")) {
    return "Falta OPENROUTER_API_KEY en .env.local. Crea una key en https://openrouter.ai/";
  }

  if (error.message.includes("not reachable")) {
    return "Ollama no está disponible. Instálalo desde https://ollama.com y ejecuta: ollama pull llama3.2";
  }

  if (error.message.includes("free tier quota is 0")) {
    return "Tu cuenta Gemini no tiene cuota gratuita disponible (límite 0). Revisa Límite de frecuencia en AI Studio o activa billing.";
  }

  if (error.message.includes("credits are depleted") || error.message.includes("prepayment")) {
    return "Se agotaron los créditos de Gemini. Recarga o activa billing en AI Studio.";
  }

  if (error.message.includes("rate limit") || error.message.includes("quota")) {
    return "Se agotó la cuota de Gemini. Inténtalo más tarde.";
  }

  if (error.message.includes("model not found")) {
    return "Modelo de Gemini no encontrado. Revisa GEMINI_MODEL en .env.local.";
  }

  return "No pudimos evaluar tu oración. Inténtalo de nuevo.";
};

const logServiceError = (error: GrammarEvaluationServiceError) => {
  const cause =
    error.cause instanceof Error
      ? { name: error.cause.name, message: error.cause.message }
      : error.cause;

  console.error("[grammar/evaluate]", {
    code: error.code,
    statusCode: error.statusCode,
    message: error.message,
    cause,
  });
};

export const POST = async (request: Request) => {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return validationErrorResponse("Invalid JSON body");
  }

  const parsed = grammarEvalRequestSchema.safeParse(body);

  if (!parsed.success) {
    const message =
      parsed.error instanceof ZodError
        ? parsed.error.issues[0]?.message ?? "Invalid request body"
        : "Invalid request body";
    return validationErrorResponse(message);
  }

  const sanitized = sanitizeUserText(parsed.data.sentence);
  if (!sanitized.ok) {
    return validationErrorResponse(sanitized.reason);
  }

  try {
    const result = await evaluateGrammarSentence({
      ...parsed.data,
      sentence: sanitized.text,
    });
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof GrammarEvaluationServiceError) {
      logServiceError(error);

      return NextResponse.json(
        {
          error: {
            code: error.code,
            message: getPublicMessage(error),
          },
        } satisfies ApiErrorResponse,
        { status: error.statusCode },
      );
    }

    console.error("[grammar/evaluate] unexpected error", error);

    return NextResponse.json(
      {
        error: {
          code: "INTERNAL_ERROR",
          message: "Error interno del servidor.",
        },
      } satisfies ApiErrorResponse,
      { status: 500 },
    );
  }
};
