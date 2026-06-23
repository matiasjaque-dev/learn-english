import { useState } from "react";
import { mockGrammarVerbs } from "@/app/features/grammar/data/mockGrammarVerbs";
import { mockGrammarWords } from "@/app/features/grammar/data/mockGrammarWords";
import { validateMeaning } from "@/app/features/grammar/lib/validateMeaning";
import { validateSentence } from "@/app/features/grammar/lib/validateSentence";
import type {
  ExerciseStep,
  GrammarItem,
  GrammarSessionConfig,
  SentenceType,
  SessionPhase,
  TenseId,
} from "@/app/features/grammar/types/grammar";

const MAX_ATTEMPTS = 2;

type PendingConfig = {
  tense: TenseId | null;
  sentenceType: SentenceType | null;
};

type ItemAttempts = {
  meaning: number;
  sentence: number;
};

type RevealedState = {
  meaning: boolean;
  sentence: boolean;
};

const getItemsForPhase = (phase: SessionPhase): GrammarItem[] => {
  if (phase === "words") return mockGrammarWords;
  if (phase === "verbs") return mockGrammarVerbs;
  return [];
};

const initialPendingConfig = (): PendingConfig => ({
  tense: null,
  sentenceType: null,
});

const initialAttempts = (): ItemAttempts => ({
  meaning: 0,
  sentence: 0,
});

const initialRevealed = (): RevealedState => ({
  meaning: false,
  sentence: false,
});

export const useGrammarSession = () => {
  const [phase, setPhase] = useState<SessionPhase>("setup");
  const [config, setConfig] = useState<GrammarSessionConfig | null>(null);
  const [pendingConfig, setPendingConfig] =
    useState<PendingConfig>(initialPendingConfig);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [step, setStep] = useState<ExerciseStep>("meaning");
  const [attempts, setAttempts] = useState<ItemAttempts>(initialAttempts);
  const [revealed, setRevealed] = useState<RevealedState>(initialRevealed);
  const [feedback, setFeedback] = useState("");

  const items =
    phase === "words" || phase === "verbs" ? getItemsForPhase(phase) : [];
  const currentItem = items[currentIndex] ?? null;
  const totalItems = items.length;

  const resetItemState = () => {
    setStep("meaning");
    setAttempts(initialAttempts());
    setRevealed(initialRevealed());
    setFeedback("");
  };

  const advanceToNextItem = () => {
    const isLastItem = currentIndex >= items.length - 1;

    if (!isLastItem) {
      setCurrentIndex((index) => index + 1);
      resetItemState();
      return;
    }

    if (phase === "words") {
      setPhase("verbs");
      setCurrentIndex(0);
      resetItemState();
      return;
    }

    if (phase === "verbs") {
      setPhase("complete");
    }
  };

  const setPendingTense = (tense: TenseId) => {
    setPendingConfig((current) => ({ ...current, tense }));
  };

  const setPendingSentenceType = (sentenceType: SentenceType) => {
    setPendingConfig((current) => ({ ...current, sentenceType }));
  };

  const canStartSession =
    pendingConfig.tense !== null && pendingConfig.sentenceType !== null;

  const startSession = () => {
    if (!canStartSession || !pendingConfig.tense || !pendingConfig.sentenceType) {
      return;
    }

    setConfig({
      tense: pendingConfig.tense,
      sentenceType: pendingConfig.sentenceType,
    });
    setPhase("words");
    setCurrentIndex(0);
    resetItemState();
  };

  const submitMeaning = (input: string) => {
    if (!currentItem) return;

    const result = validateMeaning(input, currentItem.translation);

    if (result.isValid) {
      setStep("sentence");
      setFeedback("");
      return;
    }

    setAttempts((current) => ({
      ...current,
      meaning: current.meaning + 1,
    }));
    setFeedback(result.message ?? "Significado incorrecto. Inténtalo de nuevo.");
  };

  const revealMeaning = () => {
    setRevealed((current) => ({ ...current, meaning: true }));
    setFeedback("");
  };

  const continueToSentence = () => {
    setStep("sentence");
    setFeedback("");
  };

  const submitSentence = (input: string) => {
    if (!currentItem || !config) return;

    const result = validateSentence(input, currentItem, config);

    if (result.isValid) {
      advanceToNextItem();
      return;
    }

    setAttempts((current) => ({
      ...current,
      sentence: current.sentence + 1,
    }));
    setFeedback(result.message ?? "La oración no cumple los requisitos.");
  };

  const revealSentence = () => {
    setRevealed((current) => ({ ...current, sentence: true }));
    setFeedback("");
  };

  const continueAfterSentence = () => {
    advanceToNextItem();
  };

  const restartSession = () => {
    setPhase("setup");
    setConfig(null);
    setPendingConfig(initialPendingConfig());
    setCurrentIndex(0);
    resetItemState();
  };

  const canRevealMeaning =
    step === "meaning" &&
    attempts.meaning >= MAX_ATTEMPTS &&
    !revealed.meaning;

  const canRevealSentence =
    step === "sentence" &&
    attempts.sentence >= MAX_ATTEMPTS &&
    !revealed.sentence;

  const exampleSentence =
    currentItem && config
      ? currentItem.examples[config.tense][config.sentenceType]
      : "";

  return {
    phase,
    config,
    pendingConfig,
    currentIndex,
    step,
    attempts,
    revealed,
    feedback,
    currentItem,
    totalItems,
    exampleSentence,
    canStartSession,
    canRevealMeaning,
    canRevealSentence,
    setPendingTense,
    setPendingSentenceType,
    startSession,
    submitMeaning,
    revealMeaning,
    continueToSentence,
    submitSentence,
    revealSentence,
    continueAfterSentence,
    restartSession,
  };
};
