"use client";

import {
  Box,
  ButtonBase,
  Card,
  CardContent,
  Typography,
} from "@mui/material";
import { STORIES } from "@/app/features/guided-stories/data/storiesData";
import type { Story } from "@/app/features/guided-stories/types/story";

type StorySelectorProps = {
  onSelect: (story: Story) => void;
};

export const StorySelector = ({ onSelect }: StorySelectorProps) => (
  <Box
    sx={{
      display: "grid",
      gap: 2,
      gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
    }}
  >
    {STORIES.map((story) => (
      <ButtonBase
        key={story.id}
        onClick={() => onSelect(story)}
        sx={{
          display: "block",
          textAlign: "left",
          borderRadius: 2,
          width: "100%",
        }}
      >
        <Card
          sx={{
            height: "100%",
            backgroundColor: "background.paper",
            border: "1px solid #334155",
            transition: "border-color 0.2s ease, transform 0.2s ease",
            "&:hover": {
              borderColor: "primary.main",
              transform: "translateY(-2px)",
            },
          }}
        >
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              {story.title}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", mb: 2, minHeight: 48 }}
            >
              {story.description}
            </Typography>
            <Typography variant="caption" sx={{ color: "primary.main" }}>
              {story.questions.length} preguntas
            </Typography>
          </CardContent>
        </Card>
      </ButtonBase>
    ))}
  </Box>
);
