"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { Flashcard } from "@/app/features/vocabulary/components/Flashcard";
import { FlashcardControls } from "@/app/features/vocabulary/components/FlashcardControls";
import { mockFlashcards } from "@/app/features/vocabulary/data/mockFlashcards";

export const VocabularyView = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentCard = mockFlashcards[currentIndex];

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, mockFlashcards.length - 1));
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Vocabulary Builder
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 4 }}>
        Practice technical English terms with flashcards. Reveal the translation
        when you are ready.
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minHeight: 400,
        }}
      >
        <Flashcard key={currentIndex} item={currentCard} />

        <FlashcardControls
          currentIndex={currentIndex}
          total={mockFlashcards.length}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      </Box>
    </Box>
  );
};
