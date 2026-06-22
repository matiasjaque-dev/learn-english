import { normalizeText } from "@/app/features/grammar/lib/normalizeText";
import type { ValidationResult } from "@/app/features/grammar/types/grammar";

const parseTranslationAlternatives = (translation: string): string[] =>
  translation
    .split("/")
    .map((part) => normalizeText(part))
    .filter((part) => part.length > 0);

export const validateMeaning = (
  input: string,
  expectedTranslation: string,
): ValidationResult => {
  const normalizedInput = normalizeText(input);

  if (normalizedInput.length === 0) {
    return { isValid: false, message: "Escribe el significado en español." };
  }

  const alternatives = parseTranslationAlternatives(expectedTranslation);
  const isValid = alternatives.some(
    (alternative) => normalizedInput === alternative,
  );

  if (isValid) {
    return { isValid: true };
  }

  return {
    isValid: false,
    message: "Significado incorrecto. Inténtalo de nuevo.",
  };
};
