import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { storyEvalRequestSchema } from "@/app/features/guided-stories/lib/schemas/storyEvalSchema";
import { sanitizeUserText } from "@/lib/security/sanitizeUserText";
import {
  evaluateStoryAnswer,
  StoryEvaluationServiceError,
} from "@/server/ai/storyEvaluationService";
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

const getPublicMessage = (error: StoryEvaluationServiceError): string => {
  if (error.code === "AI_RESPONSE_INVALID") {
    return "La evaluación no fue válida. Inténtalo de nuevo.";
  }

  if (error.code === "INTERNAL_ERROR") {
    return "Error interno del servidor.";
  }

  if (isDev && error.message) {
    return error.message;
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

  if (error.message.includes("rate limit") || error.message.includes("quota")) {
    return "Se agotó la cuota del proveedor de IA. Inténtalo más tarde.";
  }

  return "No pudimos evaluar tu respuesta. Inténtalo de nuevo.";
};

const logServiceError = (error: StoryEvaluationServiceError) => {
  const cause =
    error.cause instanceof Error
      ? { name: error.cause.name, message: error.cause.message }
      : error.cause;

  console.error("[guided-stories/evaluate]", {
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

  const parsed = storyEvalRequestSchema.safeParse(body);

  if (!parsed.success) {
    const message =
      parsed.error instanceof ZodError
        ? parsed.error.issues[0]?.message ?? "Invalid request body"
        : "Invalid request body";
    return validationErrorResponse(message);
  }

  const sanitized = sanitizeUserText(parsed.data.userResponse);
  if (!sanitized.ok) {
    return validationErrorResponse(sanitized.reason);
  }

  try {
    const result = await evaluateStoryAnswer({
      ...parsed.data,
      userResponse: sanitized.text,
    });
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof StoryEvaluationServiceError) {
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

    console.error("[guided-stories/evaluate] unexpected error", error);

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
