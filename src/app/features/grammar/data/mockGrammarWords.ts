import { mockFlashcards } from "@/app/features/vocabulary/data/mockFlashcards";
import type { GrammarItem, TenseId, SentenceType } from "@/app/features/grammar/types/grammar";

type ExamplesMap = Record<TenseId, Record<SentenceType, string>>;

const wordExamplesByTerm: Record<string, ExamplesMap> = {
  deployment: {
    presentSimple: {
      question: "Does your team handle deployment every Friday?",
      positive: "Our team handles deployment every Friday.",
      negative: "Our team doesn't handle deployment every Friday.",
    },
    presentContinuous: {
      question: "Are you planning the deployment this week?",
      positive: "We are planning the deployment this week.",
      negative: "We are not planning the deployment this week.",
    },
    pastSimple: {
      question: "Did the deployment fail last night?",
      positive: "The deployment failed last night.",
      negative: "The deployment didn't fail last night.",
    },
  },
  refactor: {
    presentSimple: {
      question: "Do you refactor legacy code often?",
      positive: "We refactor legacy code often.",
      negative: "We don't refactor legacy code often.",
    },
    presentContinuous: {
      question: "Are you doing a refactor this sprint?",
      positive: "We are doing a refactor this sprint.",
      negative: "We are not doing a refactor this sprint.",
    },
    pastSimple: {
      question: "Did you complete the refactor last week?",
      positive: "We completed the refactor last week.",
      negative: "We didn't complete the refactor last week.",
    },
  },
  throughput: {
    presentSimple: {
      question: "Does the API throughput meet our SLA?",
      positive: "The API throughput meets our SLA.",
      negative: "The API throughput doesn't meet our SLA.",
    },
    presentContinuous: {
      question: "Is the throughput decreasing after the release?",
      positive: "The throughput is decreasing after the release.",
      negative: "The throughput is not decreasing after the release.",
    },
    pastSimple: {
      question: "Did the throughput drop yesterday?",
      positive: "The throughput dropped yesterday.",
      negative: "The throughput didn't drop yesterday.",
    },
  },
  rollback: {
    presentSimple: {
      question: "Do you need a rollback after this deploy?",
      positive: "We need a rollback after this deploy.",
      negative: "We don't need a rollback after this deploy.",
    },
    presentContinuous: {
      question: "Are you performing a rollback right now?",
      positive: "We are performing a rollback right now.",
      negative: "We are not performing a rollback right now.",
    },
    pastSimple: {
      question: "Did you execute a rollback last night?",
      positive: "We executed a rollback last night.",
      negative: "We didn't execute a rollback last night.",
    },
  },
  scalability: {
    presentSimple: {
      question: "Does scalability matter for this microservice?",
      positive: "Scalability matters for this microservice.",
      negative: "Scalability doesn't matter for this microservice.",
    },
    presentContinuous: {
      question: "Are you improving scalability this quarter?",
      positive: "We are improving scalability this quarter.",
      negative: "We are not improving scalability this quarter.",
    },
    pastSimple: {
      question: "Did scalability become a priority last year?",
      positive: "Scalability became a priority last year.",
      negative: "Scalability didn't become a priority last year.",
    },
  },
};

export const mockGrammarWords: GrammarItem[] = mockFlashcards.map((card) => ({
  id: `w-${card.id}`,
  term: card.term,
  translation: card.translation,
  kind: "word" as const,
  examples: wordExamplesByTerm[card.term],
}));
