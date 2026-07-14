import { getSentenceTypeLabel } from "@/app/features/grammar/constants/sentenceTypes";
import { getTenseLabel } from "@/app/features/grammar/constants/tenses";
import { getPromptSentenceForExercise } from "@/app/features/grammar/lib/validateExerciseResponse";
import type { RoundExercise, TenseId } from "@/app/features/grammar/types/grammar";

export const buildExercisePromptContext = (
  exercise: RoundExercise,
  tense: TenseId,
): string => {
  const { item, mode } = exercise;
  const tenseLabel = getTenseLabel(tense);
  const promptSentence = getPromptSentenceForExercise(exercise, tense);

  if (mode === "free") {
    const sentenceTypeLabel = getSentenceTypeLabel(
      exercise.sentenceType,
    ).toLowerCase();
    return `Write a ${sentenceTypeLabel} sentence in ${tenseLabel} using the term "${item.term}".`;
  }

  if (mode === "questionAnswer" && promptSentence) {
    const answerLabel = getSentenceTypeLabel(
      exercise.answerType ?? "positive",
    ).toLowerCase();
    return `Answer in ${answerLabel} form (${tenseLabel}) to this question: "${promptSentence}". The answer must include "${item.term}".`;
  }

  if (mode === "conversion" && promptSentence) {
    const targetLabel =
      exercise.conversionTarget === "question" ? "question" : "negative";
    return `Convert this positive sentence into ${targetLabel} form (${tenseLabel}): "${promptSentence}". Keep "${item.term}" in the answer.`;
  }

  return `Write a sentence in ${tenseLabel} using "${item.term}".`;
};
