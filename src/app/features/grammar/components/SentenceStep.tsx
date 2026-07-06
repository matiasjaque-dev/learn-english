"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import {
  sentenceSchema,
  type SentenceFormValues,
} from "@/app/features/grammar/lib/schemas";

type SentenceStepProps = {
  feedback: string;
  canReveal: boolean;
  revealed: boolean;
  exampleSentence: string;
  tenseLabel: string;
  sentenceTypeLabel: string;
  term: string;
  onSubmit: (sentence: string) => void;
  onReveal: () => void;
  onContinue: () => void;
};

export const SentenceStep = ({
  feedback,
  canReveal,
  revealed,
  exampleSentence,
  tenseLabel,
  sentenceTypeLabel,
  term,
  onSubmit,
  onReveal,
  onContinue,
}: SentenceStepProps) => {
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
        Escribe una oración en <strong>{tenseLabel}</strong>, forma{" "}
        <strong>{sentenceTypeLabel.toLowerCase()}</strong>, usando{" "}
        <strong>{term}</strong>.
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
