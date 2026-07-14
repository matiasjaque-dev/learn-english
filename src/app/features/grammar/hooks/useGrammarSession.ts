"use client";

import { useState } from "react";
import { buildExercisePromptContext } from "@/app/features/grammar/lib/buildExercisePromptContext";
import { mapGrammarEvalToUi } from "@/app/features/grammar/lib/mappers/mapGrammarEvalToUi";
import { buildRoundExercises } from "@/app/features/grammar/lib/pickRoundExercises";
import { validateMeaning } from "@/app/features/grammar/lib/validateMeaning";
import {
  getExampleForExercise,
  validateExerciseResponse,
} from "@/app/features/grammar/lib/validateExerciseResponse";
import type {
  EvalState,
  ExerciseStep,
  FeedbackSource,
  GrammarSessionConfig,
  ItemKind,
  RoundExercise,
  SentenceType,
  SessionPhase,
  TopicCategory,
  TenseId,
} from "@/app/features/grammar/types/grammar";
import { useGrammarEvaluation } from "@/hooks/ai/useGrammarEvaluation";
import type { GrammarEvalResult } from "@/types/api/grammar";
import { GrammarEvalClientError } from "@/types/api/errors";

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

const getTargetSentenceType = (exercise: RoundExercise): SentenceType => {
  if (exercise.mode === "free") {
    return exercise.sentenceType;
  }

  if (exercise.mode === "questionAnswer") {
    return exercise.answerType ?? "positive";
  }

  return exercise.conversionTarget ?? "question";
};

export const useGrammarSession = () => {
  const grammarEvaluation = useGrammarEvaluation();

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
  const [feedbackSource, setFeedbackSource] = useState<FeedbackSource>(null);
  const [evalState, setEvalState] = useState<EvalState>("idle");
  const [aiEvalResult, setAiEvalResult] = useState<GrammarEvalResult | null>(
    null,
  );

  const currentExercise = roundExercises[currentIndex] ?? null;
  const currentItem = currentExercise?.item ?? null;
  const totalItems = roundExercises.length;
  const isEvaluating = evalState === "evaluating" || grammarEvaluation.isPending;

  const resetItemState = () => {
    setStep("meaning");
    setAttempts(initialAttempts());
    setRevealed(initialRevealed());
    setFeedback("");
    setFeedbackSource(null);
    setEvalState("idle");
    setAiEvalResult(null);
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
      setFeedbackSource(null);
      return;
    }

    setAttempts((current) => ({
      ...current,
      meaning: current.meaning + 1,
    }));
    setFeedback(result.message ?? "Significado incorrecto. Inténtalo de nuevo.");
    setFeedbackSource("heuristic");
  };

  const revealMeaning = () => {
    setRevealed((current) => ({ ...current, meaning: true }));
    setFeedback("");
    setFeedbackSource(null);
  };

  const continueToResponse = () => {
    setStep("response");
    setFeedback("");
    setFeedbackSource(null);
  };

  const submitResponse = async (input: string) => {
    if (!currentExercise || !config || isEvaluating) return;

    const heuristicResult = validateExerciseResponse(
      input,
      currentExercise,
      config.tense,
    );

    const shouldCallAI =
      heuristicResult.isValid || attempts.response >= 1;

    if (!shouldCallAI) {
      setAttempts((current) => ({
        ...current,
        response: current.response + 1,
      }));
      setFeedback(
        heuristicResult.message ?? "La oración no cumple los requisitos.",
      );
      setFeedbackSource("heuristic");
      setAiEvalResult(null);
      return;
    }

    setEvalState("evaluating");
    setFeedback("");
    setFeedbackSource(null);

    try {
      const result = await grammarEvaluation.mutateAsync({
        sentence: input,
        term: currentExercise.item.term,
        tense: config.tense,
        sentenceType: getTargetSentenceType(currentExercise),
        mode: currentExercise.mode,
        exercisePrompt: buildExercisePromptContext(
          currentExercise,
          config.tense,
        ),
      });

      setEvalState("idle");
      setAiEvalResult(result);

      if (result.isCorrect) {
        advanceToNextItem();
        return;
      }

      setAttempts((current) => ({
        ...current,
        response: current.response + 1,
      }));

      const uiFeedback = mapGrammarEvalToUi(result);
      setFeedback(uiFeedback.message);
      setFeedbackSource("ai");
    } catch (error) {
      setEvalState("error");

      const message =
        error instanceof GrammarEvalClientError
          ? error.message
          : "No pudimos evaluar tu oración. Inténtalo de nuevo.";

      setFeedback(message);
      setFeedbackSource(null);
      setAiEvalResult(null);
    }
  };

  const revealResponse = () => {
    setRevealed((current) => ({ ...current, response: true }));
    setFeedback("");
    setFeedbackSource(null);
    setAiEvalResult(null);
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
    feedbackSource,
    evalState,
    isEvaluating,
    aiEvalResult,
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
