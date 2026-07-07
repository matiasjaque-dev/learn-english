import { useState } from "react";
import { buildRoundExercises } from "@/app/features/grammar/lib/pickRoundExercises";
import { validateMeaning } from "@/app/features/grammar/lib/validateMeaning";
import {
  getExampleForExercise,
  validateExerciseResponse,
} from "@/app/features/grammar/lib/validateExerciseResponse";
import type {
  ExerciseStep,
  GrammarSessionConfig,
  ItemKind,
  RoundExercise,
  SessionPhase,
  TopicCategory,
  TenseId,
} from "@/app/features/grammar/types/grammar";

const MAX_ATTEMPTS = 2;

type PendingConfig = {
  tense: TenseId | null;
  itemKind: ItemKind | null;
  topic: TopicCategory | null;
};

type ItemAttempts = {
  meaning: number;
  response: number;
};

type RevealedState = {
  meaning: boolean;
  response: boolean;
};

const initialPendingConfig = (): PendingConfig => ({
  tense: null,
  itemKind: null,
  topic: null,
});

const initialAttempts = (): ItemAttempts => ({
  meaning: 0,
  response: 0,
});

const initialRevealed = (): RevealedState => ({
  meaning: false,
  response: false,
});

export const useGrammarSession = () => {
  const [phase, setPhase] = useState<SessionPhase>("setup");
  const [config, setConfig] = useState<GrammarSessionConfig | null>(null);
  const [roundExercises, setRoundExercises] = useState<RoundExercise[]>([]);
  const [pendingConfig, setPendingConfig] =
    useState<PendingConfig>(initialPendingConfig);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [step, setStep] = useState<ExerciseStep>("meaning");
  const [attempts, setAttempts] = useState<ItemAttempts>(initialAttempts);
  const [revealed, setRevealed] = useState<RevealedState>(initialRevealed);
  const [feedback, setFeedback] = useState("");

  const currentExercise = roundExercises[currentIndex] ?? null;
  const currentItem = currentExercise?.item ?? null;
  const totalItems = roundExercises.length;

  const resetItemState = () => {
    setStep("meaning");
    setAttempts(initialAttempts());
    setRevealed(initialRevealed());
    setFeedback("");
  };

  const advanceToNextItem = () => {
    const isLastItem = currentIndex >= roundExercises.length - 1;

    if (!isLastItem) {
      setCurrentIndex((index) => index + 1);
      resetItemState();
      return;
    }

    setPhase("complete");
  };

  const setPendingTense = (tense: TenseId) => {
    setPendingConfig((current) => ({ ...current, tense }));
  };

  const setPendingItemKind = (itemKind: ItemKind) => {
    setPendingConfig((current) => ({ ...current, itemKind }));
  };

  const setPendingTopic = (topic: TopicCategory | null) => {
    setPendingConfig((current) => ({ ...current, topic }));
  };

  const canStartSession =
    pendingConfig.tense !== null && pendingConfig.itemKind !== null;

  const startSession = () => {
    if (!canStartSession || !pendingConfig.tense || !pendingConfig.itemKind) {
      return;
    }

    const sessionConfig: GrammarSessionConfig = {
      tense: pendingConfig.tense,
      itemKind: pendingConfig.itemKind,
      topic: pendingConfig.topic,
    };

    const exercises = buildRoundExercises(sessionConfig);

    if (exercises.length === 0) {
      setFeedback(
        "No hay suficientes palabras en esa categoría. Prueba otra temática.",
      );
      return;
    }

    setConfig(sessionConfig);
    setRoundExercises(exercises);
    setPhase("practice");
    setCurrentIndex(0);
    resetItemState();
    setFeedback("");
  };

  const submitMeaning = (input: string) => {
    if (!currentItem) return;

    const result = validateMeaning(input, currentItem.translation);

    if (result.isValid) {
      setStep("response");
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

  const continueToResponse = () => {
    setStep("response");
    setFeedback("");
  };

  const submitResponse = (input: string) => {
    if (!currentExercise || !config) return;

    const result = validateExerciseResponse(
      input,
      currentExercise,
      config.tense,
    );

    if (result.isValid) {
      advanceToNextItem();
      return;
    }

    setAttempts((current) => ({
      ...current,
      response: current.response + 1,
    }));
    setFeedback(result.message ?? "La oración no cumple los requisitos.");
  };

  const revealResponse = () => {
    setRevealed((current) => ({ ...current, response: true }));
    setFeedback("");
  };

  const continueAfterResponse = () => {
    advanceToNextItem();
  };

  const restartSession = () => {
    setPhase("setup");
    setConfig(null);
    setRoundExercises([]);
    setPendingConfig(initialPendingConfig());
    setCurrentIndex(0);
    resetItemState();
  };

  const canRevealMeaning =
    step === "meaning" &&
    attempts.meaning >= MAX_ATTEMPTS &&
    !revealed.meaning;

  const canRevealResponse =
    step === "response" &&
    attempts.response >= MAX_ATTEMPTS &&
    !revealed.response;

  const exampleSentence =
    currentExercise && config
      ? getExampleForExercise(currentExercise, config.tense)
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
    currentExercise,
    currentItem,
    totalItems,
    exampleSentence,
    canStartSession,
    canRevealMeaning,
    canRevealResponse,
    setPendingTense,
    setPendingItemKind,
    setPendingTopic,
    startSession,
    submitMeaning,
    revealMeaning,
    continueToResponse,
    submitResponse,
    revealResponse,
    continueAfterResponse,
    restartSession,
  };
};
