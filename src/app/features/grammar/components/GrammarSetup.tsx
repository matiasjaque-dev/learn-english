"use client";

import {
  Box,
  Button,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { TENSE_OPTIONS } from "@/app/features/grammar/constants/tenses";
import { TOPIC_OPTIONS } from "@/app/features/grammar/constants/topics";
import type {
  ItemKind,
  TopicCategory,
  TenseId,
} from "@/app/features/grammar/types/grammar";

type GrammarSetupProps = {
  tense: TenseId | null;
  itemKind: ItemKind | null;
  topic: TopicCategory | null;
  canStart: boolean;
  onTenseChange: (tense: TenseId) => void;
  onItemKindChange: (kind: ItemKind) => void;
  onTopicChange: (topic: TopicCategory | null) => void;
  onStart: () => void;
};

const ITEM_KIND_OPTIONS: { id: ItemKind; label: string }[] = [
  { id: "word", label: "Palabras" },
  { id: "verb", label: "Verbos" },
];

export const GrammarSetup = ({
  tense,
  itemKind,
  topic,
  canStart,
  onTenseChange,
  onItemKindChange,
  onTopicChange,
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

    <Typography sx={{ fontWeight: 600, mb: 1 }}>Categoría</Typography>
    <ToggleButtonGroup
      exclusive
      value={itemKind}
      onChange={(_, value: ItemKind | null) => {
        if (value) onItemKindChange(value);
      }}
      sx={{ mb: 3, flexWrap: "wrap" }}
    >
      {ITEM_KIND_OPTIONS.map((option) => (
        <ToggleButton
          key={option.id}
          value={option.id}
          sx={{ flex: { xs: "1 1 100%", sm: "0 1 auto" } }}
        >
          {option.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>

    <Typography sx={{ fontWeight: 600, mb: 1 }}>
      Temática{" "}
      <Typography component="span" sx={{ color: "text.secondary", fontWeight: 400 }}>
        (opcional)
      </Typography>
    </Typography>
    <ToggleButtonGroup
      exclusive
      value={topic ?? "all"}
      onChange={(_, value: TopicCategory | "all" | null) => {
        if (!value) return;
        onTopicChange(value === "all" ? null : value);
      }}
      sx={{ mb: 3, flexWrap: "wrap" }}
    >
      <ToggleButton value="all" sx={{ flex: { xs: "1 1 45%", sm: "0 1 auto" } }}>
        Todas
      </ToggleButton>
      {TOPIC_OPTIONS.map((option) => (
        <ToggleButton
          key={option.id}
          value={option.id}
          sx={{ flex: { xs: "1 1 45%", sm: "0 1 auto" } }}
        >
          {option.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>

    <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
      El tipo de oración y el modo de ejercicio se eligen al azar en cada
      ronda.
    </Typography>

    <Button
      variant="contained"
      disabled={!canStart}
      onClick={onStart}
      sx={{ width: { xs: "100%", md: "auto" } }}
    >
      Comenzar práctica
    </Button>
  </Box>
);
