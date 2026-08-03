const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;

type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

const hitsByIp = new Map<string, number[]>();

const pruneStaleEntries = (now: number) => {
  for (const [ip, timestamps] of hitsByIp) {
    const fresh = timestamps.filter((ts) => now - ts < WINDOW_MS);
    if (fresh.length === 0) {
      hitsByIp.delete(ip);
    } else {
      hitsByIp.set(ip, fresh);
    }
  }
};

export const checkRateLimit = (ip: string): RateLimitResult => {
  const now = Date.now();
  pruneStaleEntries(now);

  const timestamps = (hitsByIp.get(ip) ?? []).filter(
    (ts) => now - ts < WINDOW_MS,
  );

  if (timestamps.length >= MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((WINDOW_MS - (now - oldest)) / 1000),
    );

    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  timestamps.push(now);
  hitsByIp.set(ip, timestamps);

  return {
    allowed: true,
    remaining: MAX_REQUESTS - timestamps.length,
    retryAfterSeconds: 0,
  };
};

export const getClientIp = (request: Request): string => {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
};
