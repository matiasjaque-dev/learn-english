"use client";

import type { ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { getSentenceTypeLabel } from "@/app/features/grammar/constants/sentenceTypes";
import {
  sentenceSchema,
  type SentenceFormValues,
} from "@/app/features/grammar/lib/schemas";
import { getPromptSentenceForExercise } from "@/app/features/grammar/lib/validateExerciseResponse";
import type { RoundExercise, TenseId } from "@/app/features/grammar/types/grammar";

type ExerciseResponseStepProps = {
  exercise: RoundExercise;
  tense: TenseId;
  tenseLabel: string;
  feedback: string;
  canReveal: boolean;
  revealed: boolean;
  exampleSentence: string;
  onSubmit: (sentence: string) => void;
  onReveal: () => void;
  onContinue: () => void;
};

const buildPrompt = (
  exercise: RoundExercise,
  tense: TenseId,
  tenseLabel: string,
): ReactNode => {
  const { item, mode } = exercise;
  const promptSentence = getPromptSentenceForExercise(exercise, tense);

  if (mode === "free") {
    const sentenceTypeLabel = getSentenceTypeLabel(
      exercise.sentenceType,
    ).toLowerCase();
    return (
      <>
        Escribe una oración en <strong>{tenseLabel}</strong>, forma{" "}
        <strong>{sentenceTypeLabel}</strong>, usando{" "}
        <strong>{item.term}</strong>.
      </>
    );
  }

  if (mode === "questionAnswer" && promptSentence) {
    const answerLabel = getSentenceTypeLabel(
      exercise.answerType ?? "positive",
    ).toLowerCase();
    return (
      <>
        Responde en forma <strong>{answerLabel}</strong> a esta pregunta (
        <strong>{tenseLabel}</strong>):
        <Box
          component="blockquote"
          sx={{
            borderLeft: "3px solid",
            borderColor: "primary.main",
            pl: 2,
            my: 1.5,
            color: "text.primary",
          }}
        >
          {promptSentence}
        </Box>
        Tu respuesta debe incluir <strong>{item.term}</strong>.
      </>
    );
  }

  if (mode === "conversion" && promptSentence) {
    const targetLabel =
      exercise.conversionTarget === "question"
        ? "pregunta"
        : "negativa";
    return (
      <>
        Convierte esta oración afirmativa en forma{" "}
        <strong>{targetLabel}</strong> (<strong>{tenseLabel}</strong>):
        <Box
          component="blockquote"
          sx={{
            borderLeft: "3px solid",
            borderColor: "primary.main",
            pl: 2,
            my: 1.5,
            color: "text.primary",
          }}
        >
          {promptSentence}
        </Box>
        Mantén <strong>{item.term}</strong> en tu respuesta.
      </>
    );
  }

  return null;
};

export const ExerciseResponseStep = ({
  exercise,
  tense,
  tenseLabel,
  feedback,
  canReveal,
  revealed,
  exampleSentence,
  onSubmit,
  onReveal,
  onContinue,
}: ExerciseResponseStepProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SentenceFormValues>({
    resolver: zodResolver(sentenceSchema),
    defaultValues: { sentence: "" },
  });

  const handleFormSubmit = (data: SentenceFormValues) => {
    onSubmit(data.sentence);
  };

  return (
    <Box component="form" onSubmit={handleSubmit(handleFormSubmit)}>
      <Typography sx={{ mb: 2 }}>
        {buildPrompt(exercise, tense, tenseLabel)}
      </Typography>
      <TextField
        fullWidth
        multiline
        minRows={3}
        {...register("sentence")}
        placeholder="Tu oración en inglés"
        error={Boolean(errors.sentence)}
        helperText={errors.sentence?.message}
        disabled={revealed}
        sx={{ mb: 2 }}
      />
      {!revealed && (
        <Button
          type="submit"
          variant="contained"
          sx={{ width: { xs: "100%", md: "auto" } }}
        >
          Comprobar
        </Button>
      )}
      {feedback && !revealed && (
        <Typography sx={{ color: "error.main", mt: 2 }}>{feedback}</Typography>
      )}
      {canReveal && (
        <Button
          sx={{ mt: 2, display: "block", width: { xs: "100%", md: "auto" } }}
          onClick={onReveal}
        >
          Ver ejemplo
        </Button>
      )}
      {revealed && (
        <Box sx={{ mt: 2 }}>
          <Typography sx={{ color: "success.main", mb: 2 }}>
            Ejemplo: {exampleSentence}
          </Typography>
          <Button
            variant="contained"
            onClick={onContinue}
            sx={{ width: { xs: "100%", md: "auto" } }}
          >
            Continuar
          </Button>
        </Box>
      )}
    </Box>
  );
};
