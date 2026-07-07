"use client";

import { AppBar, Box, Toolbar, Typography, useMediaQuery, useTheme } from "@mui/material";
import { MobileGrammarRedirect } from "@/app/components/layout/MobileGrammarRedirect";
import Sidebar from "@/app/features/navigation/components/Sidebar";

type AppShellProps = {
  children: React.ReactNode;
};

export const AppShell = ({ children }: AppShellProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      <MobileGrammarRedirect />
      {!isMobile && <Sidebar />}

      {isMobile && (
        <AppBar
          position="fixed"
          elevation={0}
          sx={{
            bgcolor: "background.paper",
            borderBottom: "1px solid #334155",
          }}
        >
          <Toolbar sx={{ flexDirection: "column", alignItems: "flex-start", py: 1.5 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "primary.main", lineHeight: 1.2 }}
            >
              LingoCoach AI
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              Grammar Capsules
            </Typography>
          </Toolbar>
        </AppBar>
      )}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          color: "text.primary",
          p: { xs: 2, sm: 3, md: 4 },
          pt: { xs: 9, md: 4 },
          width: "100%",
          minWidth: 0,
        }}
      >
        {children}
      </Box>
    </Box>
  );
};
