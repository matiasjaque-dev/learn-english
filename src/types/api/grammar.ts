import type {
  ExerciseMode,
  SentenceType,
  TenseId,
} from "@/app/features/grammar/types/grammar";

export type GrammarEvalContext = {
  sentence: string;
  term: string;
  tense: TenseId;
  sentenceType: SentenceType;
  mode: ExerciseMode;
  exercisePrompt: string;
};

export type GrammarEvalResult = {
  isCorrect: boolean;
  score: number;
  grammarFeedback: string;
  betterVersion: string;
  errors: string[];
};

export type GrammarEvalRequest = GrammarEvalContext;

export type GrammarEvalResponse = GrammarEvalResult;
