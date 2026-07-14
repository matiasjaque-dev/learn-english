import axios from "axios";

const DEFAULT_TIMEOUT_MS = 15_000;

export const createAiHttpClient = (timeoutMs?: number) =>
  axios.create({
    timeout:
      timeoutMs ??
      (Number(process.env.AI_REQUEST_TIMEOUT_MS) || DEFAULT_TIMEOUT_MS),
    headers: {
      "Content-Type": "application/json",
    },
  });

export const aiHttpClient = createAiHttpClient();
