"use client";

import { Box, Chip, LinearProgress, Typography } from "@mui/material";
import { getExerciseModeLabel } from "@/app/features/grammar/constants/exerciseModes";
import { getSentenceTypeLabel } from "@/app/features/grammar/constants/sentenceTypes";
import type { RoundExercise } from "@/app/features/grammar/types/grammar";

type ExerciseHeaderProps = {
  exerciseLabel: string;
  currentIndex: number;
  totalItems: number;
  exercise: RoundExercise;
  tenseLabel: string;
};

export const ExerciseHeader = ({
  exerciseLabel,
  currentIndex,
  totalItems,
  exercise,
  tenseLabel,
}: ExerciseHeaderProps) => {
  const progressValue =
    totalItems > 0 ? ((currentIndex + 1) / totalItems) * 100 : 0;

  const { item, mode, sentenceType } = exercise;

  const modeDetail =
    mode === "free"
      ? getSentenceTypeLabel(sentenceType)
      : getExerciseModeLabel(mode);

  return (
    <Box>
      <Typography sx={{ fontWeight: 600, mb: 1 }}>
        {exerciseLabel} ({currentIndex + 1}/{totalItems})
      </Typography>
      <LinearProgress
        variant="determinate"
        value={progressValue}
        sx={{ mb: 3, height: 6, borderRadius: 1 }}
      />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1,
          mb: 2,
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontWeight: 700, fontSize: { xs: "1.25rem", md: "1.5rem" } }}
        >
          {item.term}
        </Typography>
        <Chip
          label={item.kind === "word" ? "Palabra" : "Verbo"}
          size="small"
        />
        <Chip label={modeDetail} size="small" variant="outlined" />
      </Box>

      <Typography sx={{ color: "text.secondary", mb: 3 }}>
        {tenseLabel}
      </Typography>
    </Box>
  );
};
