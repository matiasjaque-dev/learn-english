import type { SentenceType } from "@/app/features/grammar/types/grammar";

export type SentenceTypeOption = {
  id: SentenceType;
  label: string;
};

export const SENTENCE_TYPE_OPTIONS: SentenceTypeOption[] = [
  { id: "question", label: "Pregunta" },
  { id: "positive", label: "Respuesta positiva" },
  { id: "negative", label: "Respuesta negativa" },
];

export const getSentenceTypeLabel = (sentenceType: SentenceType): string => {
  const option = SENTENCE_TYPE_OPTIONS.find((t) => t.id === sentenceType);
  return option?.label ?? sentenceType;
};
