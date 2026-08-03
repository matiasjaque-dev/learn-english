import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/security/rateLimit";
import type { ApiErrorResponse } from "@/types/api/errors";

export const middleware = (request: NextRequest) => {
  if (request.method !== "POST") {
    return NextResponse.next();
  }

  const ip = getClientIp(request);
  const result = checkRateLimit(ip);

  if (!result.allowed) {
    return NextResponse.json(
      {
        error: {
          code: "RATE_LIMITED",
          message:
            "Demasiadas peticiones. Espera un momento e inténtalo de nuevo.",
        },
      } satisfies ApiErrorResponse,
      {
        status: 429,
        headers: {
          "Retry-After": String(result.retryAfterSeconds),
        },
      },
    );
  }

  return NextResponse.next();
};

export const config = {
  matcher: [
    "/api/grammar/evaluate",
    "/api/guided-stories/evaluate",
  ],
};
