"use client";

import { Box, Chip, LinearProgress, Typography } from "@mui/material";
import type { ItemKind } from "@/app/features/grammar/types/grammar";

type ExerciseHeaderProps = {
  exerciseLabel: string;
  currentIndex: number;
  totalItems: number;
  term: string;
  kind: ItemKind;
  tenseLabel: string;
  sentenceTypeLabel: string;
};

export const ExerciseHeader = ({
  exerciseLabel,
  currentIndex,
  totalItems,
  term,
  kind,
  tenseLabel,
  sentenceTypeLabel,
}: ExerciseHeaderProps) => {
  const progressValue =
    totalItems > 0 ? ((currentIndex + 1) / totalItems) * 100 : 0;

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
          {term}
        </Typography>
        <Chip label={kind === "word" ? "Palabra" : "Verbo"} size="small" />
      </Box>

      <Typography sx={{ color: "text.secondary", mb: 3 }}>
        {tenseLabel} · {sentenceTypeLabel}
      </Typography>
    </Box>
  );
};
