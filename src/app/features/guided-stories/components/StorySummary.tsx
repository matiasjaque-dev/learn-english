"use client";

import { Alert, Box, Button, Typography } from "@mui/material";
import { useStoryStore } from "@/app/features/guided-stories/store/useStoryStore";

type StorySummaryProps = {
  onRestart: () => void;
};

export const StorySummary = ({ onRestart }: StorySummaryProps) => {
  const activeStory = useStoryStore((s) => s.activeStory);
  const answersHistory = useStoryStore((s) => s.answersHistory);

  if (!activeStory) return null;

  const correctCount = answersHistory.filter(
    (answer) => answer.feedback.isCorrect,
  ).length;

  return (
    <Box sx={{ maxWidth: 720 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
        Entrevista completada
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 3 }}>
        {activeStory.title} · {correctCount}/{answersHistory.length} respuestas
        evaluadas como correctas
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}>
        {answersHistory.map((answer, index) => (
          <Alert
            key={`${answer.question}-${index}`}
            severity={answer.feedback.isCorrect ? "success" : "warning"}
            sx={{ alignItems: "flex-start" }}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
              Pregunta {index + 1}: {answer.question}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Tu respuesta: {answer.userResponse}
            </Typography>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              {answer.feedback.explanation}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Versión natural:{" "}
              <Box component="span" sx={{ fontStyle: "italic" }}>
                {answer.feedback.naturalVersion}
              </Box>
            </Typography>
          </Alert>
        ))}
      </Box>

      <Button variant="contained" onClick={onRestart}>
        Otra historia
      </Button>
    </Box>
  );
};
