"use client";
import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { Box } from "@mui/material";
import { darkTheme } from "@/app/theme/theme";
import Sidebar from "@/app/features/navigation/components/Sidebar";
export const MuiProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box
        sx={{
          display: "flex",
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        <Sidebar />
        <Box component="main" sx={{ flexGrow: 1, p: 4, color: "text.primary" }}>
          {children}
        </Box>
      </Box>
    </ThemeProvider>
  );
};
