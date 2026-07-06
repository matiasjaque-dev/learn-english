"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import {
  meaningSchema,
  type MeaningFormValues,
} from "@/app/features/grammar/lib/schemas";

type MeaningStepProps = {
  feedback: string;
  canReveal: boolean;
  revealed: boolean;
  translation: string;
  onSubmit: (meaning: string) => void;
  onReveal: () => void;
  onContinue: () => void;
};

export const MeaningStep = ({
  feedback,
  canReveal,
  revealed,
  translation,
  onSubmit,
  onReveal,
  onContinue,
}: MeaningStepProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MeaningFormValues>({
    resolver: zodResolver(meaningSchema),
    defaultValues: { meaning: "" },
  });

  const handleFormSubmit = (data: MeaningFormValues) => {
    onSubmit(data.meaning);
  };

  return (
    <Box component="form" onSubmit={handleSubmit(handleFormSubmit)}>
      <Typography sx={{ mb: 2 }}>Escribe el significado en español.</Typography>
      <TextField
        fullWidth
        {...register("meaning")}
        placeholder="Significado en español"
        error={Boolean(errors.meaning)}
        helperText={errors.meaning?.message}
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
          Ver respuesta
        </Button>
      )}
      {revealed && (
        <Box sx={{ mt: 2 }}>
          <Typography sx={{ color: "success.main", mb: 2 }}>
            Respuesta: {translation}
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
