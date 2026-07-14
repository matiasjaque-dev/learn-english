import { Box, Chip, Typography } from "@mui/material";
import type { GrammarEvalResult } from "@/types/api/grammar";

type GrammarAiFeedbackProps = {
  result: GrammarEvalResult;
};

export const GrammarAiFeedback = ({ result }: GrammarAiFeedbackProps) => {
  return (
    <Box sx={{ mt: 2 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
        <Typography sx={{ color: "error.main" }}>
          {result.grammarFeedback}
        </Typography>
        <Chip label={`${result.score}/10`} size="small" color="primary" />
      </Box>

      {result.errors.length > 0 && (
        <Box component="ul" sx={{ m: 0, pl: 2.5, color: "text.secondary" }}>
          {result.errors.map((error) => (
            <Typography component="li" key={error} variant="body2">
              {error}
            </Typography>
          ))}
        </Box>
      )}

      {result.betterVersion && (
        <Typography sx={{ mt: 1.5, color: "text.secondary" }}>
          Mejor versión:{" "}
          <Box component="span" sx={{ color: "success.main", fontStyle: "italic" }}>
            {result.betterVersion}
          </Box>
        </Typography>
      )}
    </Box>
  );
};
