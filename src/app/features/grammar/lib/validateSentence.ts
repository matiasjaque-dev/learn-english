import { normalizeSentence } from "@/app/features/grammar/lib/normalizeText";
import type {
  GrammarItem,
  SentenceType,
  TenseId,
  ValidationResult,
} from "@/app/features/grammar/types/grammar";

type SentenceValidationConfig = {
  tense: TenseId;
  sentenceType: SentenceType;
};

const QUESTION_START_PATTERN =
  /^(do|does|did|am|is|are|was|were|can|could|will|would|have|has|had)\b/i;

const NEGATION_PATTERN =
  /\b(don't|doesn't|didn't|isn't|aren't|wasn't|weren't|can't|won't|haven't|hasn't|hadn't|not)\b/i;

const PRESENT_CONTINUOUS_PATTERN =
  /\b(am|is|are)\b(?:\s+(?:not\b|\w+))*\s+\w+ing\b/i;

const PAST_SIMPLE_AUX_PATTERN = /\b(did|was|were)\b/i;

const FUTURE_PATTERN = /\b(will|going\s+to)\b/i;

const escapeRegex = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const getVerbForms = (term: string): string[] => {
  const base = term.toLowerCase();

  if (base.endsWith("e")) {
    const stem = base.slice(0, -1);
    return [base, `${base}s`, `${stem}ing`, `${base}d`, `${stem}ed`];
  }

  if (base.endsWith("y") && base.length > 2) {
    const stem = base.slice(0, -1);
    return [base, `${stem}ies`, `${base}ing`, `${stem}ied`];
  }

  const lastChar = base.at(-1) ?? "";
  const isConsonantVowelConsonant =
    base.length >= 3 &&
    !"aeiou".includes(base.at(-3) ?? "") &&
    "aeiou".includes(base.at(-2) ?? "") &&
    !"aeiou".includes(lastChar);

  if (isConsonantVowelConsonant) {
    return [
      base,
      `${base}${lastChar}s`,
      `${base}${lastChar}ing`,
      `${base}${lastChar}ed`,
    ];
  }

  return [base, `${base}s`, `${base}ing`, `${base}ed`];
};

const containsTerm = (sentence: string, item: GrammarItem): boolean => {
  const forms =
    item.kind === "verb" ? getVerbForms(item.term) : [item.term.toLowerCase()];

  return forms.some((form) => {
    const pattern = new RegExp(`\\b${escapeRegex(form)}\\b`, "i");
    return pattern.test(sentence);
  });
};

const isQuestion = (sentence: string): boolean => {
  const trimmed = sentence.trim();
  return trimmed.endsWith("?") && QUESTION_START_PATTERN.test(trimmed);
};

const isNegative = (sentence: string): boolean =>
  NEGATION_PATTERN.test(sentence);

const validateSentenceType = (
  sentence: string,
  sentenceType: SentenceType,
): ValidationResult => {
  const question = isQuestion(sentence);
  const negative = isNegative(sentence);

  if (sentenceType === "question") {
    if (!sentence.trim().endsWith("?")) {
      return { isValid: false, message: "Falta el signo de pregunta." };
    }
    if (!QUESTION_START_PATTERN.test(sentence.trim())) {
      return {
        isValid: false,
        message:
          "La pregunta debe empezar con un auxiliar (do, does, did, am, is, are, was, were...).",
      };
    }
    return { isValid: true };
  }

  if (sentenceType === "negative") {
    if (question) {
      return {
        isValid: false,
        message: "La respuesta negativa no debe ser una pregunta.",
      };
    }
    if (!negative) {
      return {
        isValid: false,
        message:
          "Debe usar forma negativa (don't, doesn't, didn't, not, isn't...).",
      };
    }
    return { isValid: true };
  }

  if (question) {
    return {
      isValid: false,
      message: "La respuesta positiva no debe ser una pregunta.",
    };
  }

  if (negative) {
    return {
      isValid: false,
      message: "La respuesta positiva no debe incluir negación.",
    };
  }

  return { isValid: true };
};

const validateTense = (
  sentence: string,
  tense: TenseId,
): ValidationResult => {
  if (FUTURE_PATTERN.test(sentence)) {
    return {
      isValid: false,
      message: "No uses tiempo futuro (will / going to) para este ejercicio.",
    };
  }

  if (tense === "presentContinuous") {
    if (!PRESENT_CONTINUOUS_PATTERN.test(sentence)) {
      return {
        isValid: false,
        message:
          "No parece Present Continuous (falta am/is/are + verbo en -ing).",
      };
    }
    return { isValid: true };
  }

  if (PRESENT_CONTINUOUS_PATTERN.test(sentence)) {
    return {
      isValid: false,
      message: "No uses Present Continuous para este ejercicio.",
    };
  }

  if (tense === "pastSimple") {
    const hasPastMarker =
      PAST_SIMPLE_AUX_PATTERN.test(sentence) || /\b\w+ed\b/i.test(sentence);

    if (!hasPastMarker) {
      return {
        isValid: false,
        message:
          "No parece Past Simple (usa did/was/were o forma en -ed/irregular).",
      };
    }
    return { isValid: true };
  }

  if (PAST_SIMPLE_AUX_PATTERN.test(sentence) || /\b\w+ed\b/i.test(sentence)) {
    return {
      isValid: false,
      message: "No uses Past Simple para este ejercicio.",
    };
  }

  return { isValid: true };
};

export const validateSentence = (
  input: string,
  item: GrammarItem,
  config: SentenceValidationConfig,
): ValidationResult => {
  const sentence = normalizeSentence(input);

  if (sentence.length < 5) {
    return {
      isValid: false,
      message: "La oración es demasiado corta.",
    };
  }

  if (!containsTerm(sentence, item)) {
    return {
      isValid: false,
      message: `La oración debe incluir la palabra "${item.term}".`,
    };
  }

  const typeResult = validateSentenceType(sentence, config.sentenceType);
  if (!typeResult.isValid) {
    return typeResult;
  }

  return validateTense(sentence, config.tense);
};
