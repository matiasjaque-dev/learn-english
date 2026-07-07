import { validateSentence } from "@/app/features/grammar/lib/validateSentence";
import type {
  GrammarItem,
  RoundExercise,
  TenseId,
  ValidationResult,
} from "@/app/features/grammar/types/grammar";

export const validateExerciseResponse = (
  input: string,
  exercise: RoundExercise,
  tense: TenseId,
): ValidationResult => {
  const { item, mode } = exercise;

  if (mode === "free") {
    return validateSentence(input, item, {
      tense,
      sentenceType: exercise.sentenceType,
    });
  }

  if (mode === "questionAnswer") {
    const answerType = exercise.answerType ?? "positive";
    return validateSentence(input, item, { tense, sentenceType: answerType });
  }

  const conversionTarget = exercise.conversionTarget ?? "question";
  return validateSentence(input, item, {
    tense,
    sentenceType: conversionTarget,
  });
};

export const getExampleForExercise = (
  exercise: RoundExercise,
  tense: TenseId,
): string => {
  const { item, mode } = exercise;

  if (mode === "free") {
    return item.examples[tense][exercise.sentenceType];
  }

  if (mode === "questionAnswer") {
    const answerType = exercise.answerType ?? "positive";
    return item.examples[tense][answerType];
  }

  const conversionTarget = exercise.conversionTarget ?? "question";
  return item.examples[tense][conversionTarget];
};

export const getPromptSentenceForExercise = (
  exercise: RoundExercise,
  tense: TenseId,
): string | null => {
  if (exercise.mode === "questionAnswer") {
    return exercise.item.examples[tense].question;
  }

  if (exercise.mode === "conversion") {
    return exercise.item.examples[tense].positive;
  }

  return null;
};
