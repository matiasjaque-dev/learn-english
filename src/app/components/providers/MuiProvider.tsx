"use client";

import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { AppShell } from "@/app/components/layout/AppShell";
import { darkTheme } from "@/app/theme/theme";

export const MuiProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <AppShell>{children}</AppShell>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
};
