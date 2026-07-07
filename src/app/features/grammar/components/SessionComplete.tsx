"use client";

import { Box, Button, Typography } from "@mui/material";
import type { ItemKind } from "@/app/features/grammar/types/grammar";

type SessionCompleteProps = {
  exerciseCount: number;
  itemKind: ItemKind;
  onRestart: () => void;
};

const getKindLabel = (kind: ItemKind): string =>
  kind === "word" ? "palabras" : "verbos";

export const SessionComplete = ({
  exerciseCount,
  itemKind,
  onRestart,
}: SessionCompleteProps) => (
  <Box>
    <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
      Sesión completada
    </Typography>
    <Typography sx={{ color: "text.secondary", mb: 3 }}>
      Completaste los {exerciseCount} ejercicios de {getKindLabel(itemKind)}.
    </Typography>
    <Button variant="contained" onClick={onRestart}>
      Nueva sesión
    </Button>
  </Box>
);
