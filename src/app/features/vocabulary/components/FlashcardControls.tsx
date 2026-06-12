"use client";

import { Box, IconButton, Typography } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";

type FlashcardControlsProps = {
  currentIndex: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
};

export const FlashcardControls = ({
  currentIndex,
  total,
  onPrevious,
  onNext,
}: FlashcardControlsProps) => {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        mt: 3,
      }}
    >
      <IconButton
        onClick={onPrevious}
        disabled={isFirst}
        aria-label="Previous flashcard"
        sx={{
          color: "text.primary",
          "&.Mui-disabled": { color: "text.secondary", opacity: 0.4 },
        }}
      >
        <ChevronLeft />
      </IconButton>

      <Typography variant="caption" sx={{ color: "text.secondary", minWidth: 48, textAlign: "center" }}>
        {currentIndex + 1} / {total}
      </Typography>

      <IconButton
        onClick={onNext}
        disabled={isLast}
        aria-label="Next flashcard"
        sx={{
          color: "text.primary",
          "&.Mui-disabled": { color: "text.secondary", opacity: 0.4 },
        }}
      >
        <ChevronRight />
      </IconButton>
    </Box>
  );
};
