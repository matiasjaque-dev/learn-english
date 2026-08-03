"use client";

import { Box, Typography } from "@mui/material";
import { StoryChat } from "@/app/features/guided-stories/components/StoryChat";
import { StorySelector } from "@/app/features/guided-stories/components/StorySelector";
import { StorySummary } from "@/app/features/guided-stories/components/StorySummary";
import { useStoryStore } from "@/app/features/guided-stories/store/useStoryStore";

export const GuidedStoriesView = () => {
  const activeStory = useStoryStore((s) => s.activeStory);
  const currentQuestionIndex = useStoryStore((s) => s.currentQuestionIndex);
  const isCompleted = useStoryStore((s) => s.isCompleted);
  const selectStory = useStoryStore((s) => s.selectStory);
  const resetStory = useStoryStore((s) => s.resetStory);

  return (
    <Box>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          mb: 1,
          fontSize: { xs: "1.5rem", md: "2.125rem" },
        }}
      >
        Guided Stories
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 4 }}>
        Mini entrevistas guiadas: responde en inglés y recibe feedback de
        gramática y coherencia en tiempo real.
      </Typography>

      {!activeStory && <StorySelector onSelect={selectStory} />}

      {activeStory && !isCompleted && (
        <StoryChat key={`${activeStory.id}-${currentQuestionIndex}`} />
      )}

      {activeStory && isCompleted && (
        <StorySummary onRestart={resetStory} />
      )}
    </Box>
  );
};
