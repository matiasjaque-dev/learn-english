"use client";

import {
  Box,
  Button,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { TENSE_OPTIONS } from "@/app/features/grammar/constants/tenses";
import { SENTENCE_TYPE_OPTIONS } from "@/app/features/grammar/constants/sentenceTypes";
import type { SentenceType, TenseId } from "@/app/features/grammar/types/grammar";

type GrammarSetupProps = {
  tense: TenseId | null;
  sentenceType: SentenceType | null;
  canStart: boolean;
  onTenseChange: (tense: TenseId) => void;
  onSentenceTypeChange: (sentenceType: SentenceType) => void;
  onStart: () => void;
};

export const GrammarSetup = ({
  tense,
  sentenceType,
  canStart,
  onTenseChange,
  onSentenceTypeChange,
  onStart,
}: GrammarSetupProps) => (
  <Box sx={{ maxWidth: 520 }}>
    <Typography sx={{ fontWeight: 600, mb: 1 }}>Tiempo verbal</Typography>
    <ToggleButtonGroup
      exclusive
      value={tense}
      onChange={(_, value: TenseId | null) => {
        if (value) onTenseChange(value);
      }}
      sx={{ mb: 3, flexWrap: "wrap" }}
    >
      {TENSE_OPTIONS.map((option) => (
        <ToggleButton
          key={option.id}
          value={option.id}
          sx={{ flex: { xs: "1 1 100%", sm: "0 1 auto" } }}
        >
          {option.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>

    <Typography sx={{ fontWeight: 600, mb: 1 }}>Tipo de oración</Typography>
    <ToggleButtonGroup
      exclusive
      value={sentenceType}
      onChange={(_, value: SentenceType | null) => {
        if (value) onSentenceTypeChange(value);
      }}
      sx={{ mb: 3, flexWrap: "wrap" }}
    >
      {SENTENCE_TYPE_OPTIONS.map((option) => (
        <ToggleButton
          key={option.id}
          value={option.id}
          sx={{ flex: { xs: "1 1 100%", sm: "0 1 auto" } }}
        >
          {option.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>

    <Button
      variant="contained"
      disabled={!canStart}
      onClick={onStart}
      sx={{ width: { xs: "100%", md: "auto" } }}
    >
      Iniciar sesión
    </Button>
  </Box>
);
