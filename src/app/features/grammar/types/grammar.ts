export type TenseId = "presentSimple" | "presentContinuous" | "pastSimple";

export type SentenceType = "question" | "positive" | "negative";

export type ItemKind = "word" | "verb";

/** Temática del ítem; ampliar el union al agregar categorías nuevas. */
export type TopicCategory = "tech" | "travel" | "kids" | "kitchen";

export type ExerciseMode = "free" | "questionAnswer" | "conversion";

export type GrammarItem = {
  id: string;
  term: string;
  translation: string;
  kind: ItemKind;
  topic: TopicCategory;
  examples: Record<TenseId, Record<SentenceType, string>>;
};

/** Entrada del pool — solo metadatos; los ejemplos se generan al vuelo. */
export type GrammarPoolEntry = {
  id: string;
  term: string;
  translation: string;
  kind: ItemKind;
  topic: TopicCategory;
};

export type GrammarSessionConfig = {
  tense: TenseId;
  itemKind: ItemKind;
  /** null = mezclar todas las temáticas */
  topic: TopicCategory | null;
};

export type RoundExercise = {
  item: GrammarItem;
  mode: ExerciseMode;
  /** Tipo de oración objetivo (modo libre). */
  sentenceType: SentenceType;
  /** Respuesta esperada en modo pregunta-respuesta. */
  answerType?: "positive" | "negative";
  /** Destino de conversión (modo conversión). */
  conversionTarget?: "question" | "negative";
};

export type SessionPhase = "setup" | "practice" | "complete";

export type ExerciseStep = "meaning" | "response";

export type ValidationResult = {
  isValid: boolean;
  message?: string;
};

export type EvalState = "idle" | "evaluating" | "error";

export type FeedbackSource = "heuristic" | "ai" | null;
