import type {
  GrammarItem,
  GrammarPoolEntry,
  SentenceType,
  TenseId,
} from "@/app/features/grammar/types/grammar";

type ExamplesMap = Record<TenseId, Record<SentenceType, string>>;

/** Plantillas simples por tiempo; suficientes para validación heurística. */
const buildWordExamples = (term: string): ExamplesMap => {
  const t = term.toLowerCase();

  return {
    presentSimple: {
      question: `Do you use the ${t} every day?`,
      positive: `I use the ${t} every day.`,
      negative: `I don't use the ${t} every day.`,
    },
    presentContinuous: {
      question: `Are you using the ${t} right now?`,
      positive: `I am using the ${t} right now.`,
      negative: `I am not using the ${t} right now.`,
    },
    pastSimple: {
      question: `Did you use the ${t} yesterday?`,
      positive: `I used the ${t} yesterday.`,
      negative: `I didn't use the ${t} yesterday.`,
    },
  };
};

const buildVerbExamples = (term: string): ExamplesMap => {
  const base = term.toLowerCase();
  const ing =
    base.endsWith("e") && !base.endsWith("ee")
      ? `${base.slice(0, -1)}ing`
      : `${base}ing`;
  const past = base.endsWith("e") ? `${base}d` : `${base}ed`;

  return {
    presentSimple: {
      question: `Do you ${base} every day?`,
      positive: `I ${base} every day.`,
      negative: `I don't ${base} every day.`,
    },
    presentContinuous: {
      question: `Are you ${ing} right now?`,
      positive: `I am ${ing} right now.`,
      negative: `I am not ${ing} right now.`,
    },
    pastSimple: {
      question: `Did you ${base} yesterday?`,
      positive: `I ${past} yesterday.`,
      negative: `I didn't ${base} yesterday.`,
    },
  };
};

export const poolEntryToGrammarItem = (entry: GrammarPoolEntry): GrammarItem => ({
  ...entry,
  examples:
    entry.kind === "verb"
      ? buildVerbExamples(entry.term)
      : buildWordExamples(entry.term),
});

export const getExampleSentence = (
  item: GrammarItem,
  tense: TenseId,
  sentenceType: SentenceType,
): string => item.examples[tense][sentenceType];
