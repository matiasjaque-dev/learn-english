"use client";

import { Box, Button, Typography } from "@mui/material";

type SessionCompleteProps = {
  onRestart: () => void;
};

export const SessionComplete = ({ onRestart }: SessionCompleteProps) => (
  <Box>
    <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
      Sesión completada
    </Typography>
    <Typography sx={{ color: "text.secondary", mb: 3 }}>
      Completaste los 5 ejercicios de palabras y los 5 de verbos.
    </Typography>
    <Button variant="contained" onClick={onRestart}>
      Nueva sesión
    </Button>
  </Box>
);
