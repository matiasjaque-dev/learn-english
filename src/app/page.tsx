import React from "react";
import { Typography, Box } from "@mui/material";

export default function Home() {
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Welcome back, Mati!
      </Typography>
      <Typography sx={{ color: "text.secondary" }}>
        Selecciona un módulo en la barra lateral para comenzar tu entrenamiento
        diario.
      </Typography>
    </Box>
  );
}
