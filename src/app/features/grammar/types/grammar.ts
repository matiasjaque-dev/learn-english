export type TenseId = "presentSimple" | "presentContinuous" | "pastSimple";

export type SentenceType = "question" | "positive" | "negative";

export type ItemKind = "word" | "verb";

export type GrammarItem = {
  id: string;
  term: string;
  translation: string;
  kind: ItemKind;
  examples: Record<TenseId, Record<SentenceType, string>>;
};

export type GrammarSessionConfig = {
  tense: TenseId;
  sentenceType: SentenceType;
};

export type SessionPhase = "setup" | "words" | "verbs" | "complete";

export type ExerciseStep = "meaning" | "sentence";

export type ValidationResult = {
  isValid: boolean;
  message?: string;
};
