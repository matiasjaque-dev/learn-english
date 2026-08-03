"use client";

import { useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  TextField,
  Typography,
} from "@mui/material";
import { useStoryEvaluation } from "@/hooks/ai/useStoryEvaluation";
import {
  MAX_ATTEMPTS_PER_QUESTION,
  useStoryStore,
} from "@/app/features/guided-stories/store/useStoryStore";
import { StoryEvalClientError } from "@/types/api/errors";

const SUBMIT_DEBOUNCE_MS = 400;

export const StoryChat = () => {
  const activeStory = useStoryStore((s) => s.activeStory);
  const currentQuestionIndex = useStoryStore((s) => s.currentQuestionIndex);
  const isLoading = useStoryStore((s) => s.isLoading);
  const lastFeedback = useStoryStore((s) => s.lastFeedback);
  const phase = useStoryStore((s) => s.phase);
  const attemptCount = useStoryStore((s) => s.attemptCount);
  const lastSubmittedText = useStoryStore((s) => s.lastSubmittedText);
  const setLoading = useStoryStore((s) => s.setLoading);
  const recordAnswer = useStoryStore((s) => s.recordAnswer);
  const nextQuestion = useStoryStore((s) => s.nextQuestion);

  const [draft, setDraft] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const lastClickAtRef = useRef(0);

  const evaluation = useStoryEvaluation();

  if (!activeStory) return null;

  const question = activeStory.questions[currentQuestionIndex];
  const total = activeStory.questions.length;
  const progressLabel = `${currentQuestionIndex + 1}/${total}`;
  const isLastQuestion = currentQuestionIndex >= total - 1;
  const trimmedDraft = draft.trim();
  const attemptsExhausted = attemptCount >= MAX_ATTEMPTS_PER_QUESTION;
  const sameAsLastSubmit =
    lastSubmittedText !== null && trimmedDraft === lastSubmittedText;
  const canSubmit =
    trimmedDraft.length >= 3 &&
    !isLoading &&
    !attemptsExhausted &&
    !sameAsLastSubmit;
  const hideRetry =
    phase === "feedback" &&
    (Boolean(lastFeedback?.isCorrect) || attemptsExhausted);

  const handleSubmit = async () => {
    const now = Date.now();
    if (now - lastClickAtRef.current < SUBMIT_DEBOUNCE_MS) return;
    lastClickAtRef.current = now;

    const userResponse = draft.trim();
    if (userResponse.length < 3 || !question) return;

    if (attemptsExhausted) {
      setErrorMessage(
        "Alcanzaste el máximo de 2 intentos en esta pregunta. Avanza para continuar.",
      );
      return;
    }

    if (sameAsLastSubmit) {
      setErrorMessage("Cambia tu respuesta antes de enviarla de nuevo.");
      return;
    }

    setErrorMessage(null);
    setLoading(true);

    try {
      const result = await evaluation.mutateAsync({
        storyTitle: activeStory.title,
        question,
        userResponse,
      });

      recordAnswer(userResponse, {
        isCorrect: result.isCorrect,
        explanation: result.explanation,
        naturalVersion: result.naturalVersion,
      });
    } catch (error) {
      setLoading(false);
      const message =
        error instanceof StoryEvalClientError
          ? error.message
          : "No pudimos evaluar tu respuesta. Inténtalo de nuevo.";
      setErrorMessage(message);
    }
  };

  return (
    <Box sx={{ maxWidth: 640 }}>
      <Typography variant="overline" sx={{ color: "text.secondary" }}>
        {activeStory.title} · Pregunta {progressLabel} · Intento{" "}
        {attemptCount}/{MAX_ATTEMPTS_PER_QUESTION}
      </Typography>

      <Typography variant="h6" sx={{ fontWeight: 600, mt: 1, mb: 3 }}>
        {question}
      </Typography>

      <TextField
        fullWidth
        multiline
        minRows={3}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Escribe tu respuesta en inglés…"
        disabled={isLoading || (attemptsExhausted && Boolean(lastFeedback))}
        sx={{ mb: 2 }}
      />

      {errorMessage && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errorMessage}
        </Alert>
      )}

      {attemptsExhausted && phase === "feedback" && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Usaste los 2 intentos de esta pregunta. Revisa el feedback y avanza.
        </Alert>
      )}

      {phase === "feedback" && lastFeedback && (
        <Alert
          severity={lastFeedback.isCorrect ? "success" : "warning"}
          sx={{ mb: 2 }}
        >
          <Typography variant="body2" sx={{ mb: 1 }}>
            {lastFeedback.explanation}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Versión natural:{" "}
            <Box
              component="span"
              sx={{ fontStyle: "italic", color: "success.light" }}
            >
              {lastFeedback.naturalVersion}
            </Box>
          </Typography>
        </Alert>
      )}

      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
        {!hideRetry && (
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={!canSubmit}
            startIcon={
              isLoading ? (
                <CircularProgress size={16} color="inherit" />
              ) : undefined
            }
          >
            {phase === "feedback" ? "Enviar de nuevo" : "Evaluar respuesta"}
          </Button>
        )}

        {phase === "feedback" && (
          <Button
            variant={hideRetry ? "contained" : "outlined"}
            onClick={() => {
              setDraft("");
              setErrorMessage(null);
              nextQuestion();
            }}
            disabled={isLoading}
          >
            {isLastQuestion ? "Ver resumen" : "Avanzar"}
          </Button>
        )}
      </Box>
    </Box>
  );
};
