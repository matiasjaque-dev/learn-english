export type SanitizeUserTextResult =
  | { ok: true; text: string }
  | { ok: false; reason: string };

const INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+instructions?/i,
  /disregard\s+(all\s+)?(previous|prior|above)\s+instructions?/i,
  /olvid[ae]\s+(tus|todas\s+las|las)\s+instrucciones/i,
  /ignora\s+(tus|todas\s+las|las)\s+instrucciones/i,
  /system\s*prompt/i,
  /\bDAN\b/,
  /you\s+are\s+now\s+(a|an|my)\b/i,
  /act\s+as\s+(if\s+you|a|an)\b/i,
  /new\s+instructions\s*:/i,
  /reveal\s+(your|the)\s+(system|hidden)\s+prompt/i,
];

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export const sanitizeUserText = (input: string): SanitizeUserTextResult => {
  const text = input.replace(CONTROL_CHARS, "").replace(/\s+/g, " ").trim();

  if (text.length < 3) {
    return {
      ok: false,
      reason: "El texto es demasiado corto.",
    };
  }

  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(text)) {
      return {
        ok: false,
        reason:
          "Tu texto parece incluir instrucciones para el modelo. Escribe solo tu respuesta de inglés.",
      };
    }
  }

  return { ok: true, text };
};
