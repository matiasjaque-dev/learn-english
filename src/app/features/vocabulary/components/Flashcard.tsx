"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Collapse,
  Divider,
  Paper,
  Typography,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import type { FlashcardItem } from "@/app/features/vocabulary/types/flashcard";

type FlashcardProps = {
  item: FlashcardItem;
};

export const Flashcard = ({ item }: FlashcardProps) => {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleToggleReveal = () => {
    setIsRevealed((prev) => !prev);
  };

  return (
    <Paper
      elevation={4}
      sx={{
        width: "100%",
        maxWidth: 480,
        minHeight: 280,
        p: 4,
        bgcolor: "background.paper",
        border: "1px solid #334155",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 3,
      }}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
          flex: 1,
          justifyContent: "center",
        }}
      >
        <Chip label={item.category} color="primary" size="small" />

        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            textAlign: "center",
            wordBreak: "break-word",
          }}
        >
          {item.term}
        </Typography>

        {!isRevealed && (
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Tap to reveal the translation
          </Typography>
        )}

        <Collapse in={isRevealed} sx={{ width: "100%" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
              pt: 1,
            }}
          >
            <Divider sx={{ width: "100%", borderColor: "#334155" }} />

            <Typography
              variant="h5"
              sx={{
                fontWeight: 600,
                color: "secondary.main",
                textAlign: "center",
              }}
            >
              {item.translation}
            </Typography>

            {item.example && (
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  textAlign: "center",
                  fontStyle: "italic",
                }}
              >
                &ldquo;{item.example}&rdquo;
              </Typography>
            )}
          </Box>
        </Collapse>
      </Box>

      <Button
        variant="contained"
        onClick={handleToggleReveal}
        startIcon={isRevealed ? <VisibilityOff /> : <Visibility />}
        sx={{ minWidth: 200 }}
      >
        {isRevealed ? "Hide translation" : "Show translation"}
      </Button>
    </Paper>
  );
};
