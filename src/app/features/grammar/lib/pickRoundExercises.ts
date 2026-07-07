import { EXERCISES_PER_ROUND } from "@/app/features/grammar/constants/session";
import { getPoolByKind } from "@/app/features/grammar/data/grammarPool";
import { poolEntryToGrammarItem } from "@/app/features/grammar/lib/buildItemExamples";
import type {
  ExerciseMode,
  GrammarSessionConfig,
  RoundExercise,
  SentenceType,
} from "@/app/features/grammar/types/grammar";

const SENTENCE_TYPES: SentenceType[] = ["question", "positive", "negative"];

const EXERCISE_MODES: ExerciseMode[] = ["free", "questionAnswer", "conversion"];

const shuffle = <T>(array: T[]): T[] => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

/**
 * Elige valores aleatorios evitando repetir el mismo valor dos veces seguidas.
 * Si count > unique values, se permiten repeticiones no consecutivas.
 */
export const pickNonConsecutive = <T>(options: T[], count: number): T[] => {
  if (options.length === 0 || count === 0) return [];

  const result: T[] = [];
  let previous: T | null = null;

  for (let i = 0; i < count; i += 1) {
    const available = options.filter((option) => option !== previous);
    const pool = available.length > 0 ? available : options;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    result.push(picked);
    previous = picked;
  }

  return result;
};

const pickUniqueItems = <T extends { id: string }>(
  pool: T[],
  count: number,
): T[] => shuffle(pool).slice(0, Math.min(count, pool.length));

export const buildRoundExercises = (
  config: GrammarSessionConfig,
): RoundExercise[] => {
  const pool = getPoolByKind(config.itemKind, config.topic);
  const entries = pickUniqueItems(pool, EXERCISES_PER_ROUND);
  const sentenceTypes = pickNonConsecutive(SENTENCE_TYPES, entries.length);
  const modes = pickNonConsecutive(EXERCISE_MODES, entries.length);

  return entries.map((entry, index) => {
    const item = poolEntryToGrammarItem(entry);
    const mode = modes[index];

    const exercise: RoundExercise = {
      item,
      mode,
      sentenceType: sentenceTypes[index],
    };

    if (mode === "questionAnswer") {
      exercise.answerType =
        Math.random() < 0.5 ? "positive" : "negative";
    }

    if (mode === "conversion") {
      exercise.conversionTarget =
        Math.random() < 0.5 ? "question" : "negative";
    }

    return exercise;
  });
};
