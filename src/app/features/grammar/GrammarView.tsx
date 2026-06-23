"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  LinearProgress,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import {
  getTenseLabel,
  TENSE_OPTIONS,
} from "@/app/features/grammar/constants/tenses";
import {
  getSentenceTypeLabel,
  SENTENCE_TYPE_OPTIONS,
} from "@/app/features/grammar/constants/sentenceTypes";
import { useGrammarSession } from "@/app/features/grammar/hooks/useGrammarSession";
import type { SentenceType, TenseId } from "@/app/features/grammar/types/grammar";

export const GrammarView = () => {
  const session = useGrammarSession();
  const [meaningInput, setMeaningInput] = useState("");
  const [sentenceInput, setSentenceInput] = useState("");

  useEffect(() => {
    setMeaningInput("");
    setSentenceInput("");
  }, [session.phase, session.currentIndex, session.step]);

  const handleStartSession = () => {
    session.startSession();
  };

  const handleRestart = () => {
    session.restartSession();
  };

  const exerciseLabel =
    session.phase === "words"
      ? "Ejercicio 1 — Palabras"
      : "Ejercicio 2 — Verbos";

  const progressValue =
    session.totalItems > 0
      ? ((session.currentIndex + 1) / session.totalItems) * 100
      : 0;

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Grammar Capsules
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 4 }}>
        Practica significados y oraciones con tiempos verbales en contexto
        técnico.
      </Typography>

      {session.phase === "setup" && (
        <Box sx={{ maxWidth: 520 }}>
          <Typography sx={{ fontWeight: 600, mb: 1 }}>
            Tiempo verbal
          </Typography>
          <ToggleButtonGroup
            exclusive
            value={session.pendingConfig.tense}
            onChange={(_, value: TenseId | null) => {
              if (value) session.setPendingTense(value);
            }}
            sx={{ mb: 3, flexWrap: "wrap" }}
          >
            {TENSE_OPTIONS.map((option) => (
              <ToggleButton key={option.id} value={option.id}>
                {option.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>

          <Typography sx={{ fontWeight: 600, mb: 1 }}>
            Tipo de oración
          </Typography>
          <ToggleButtonGroup
            exclusive
            value={session.pendingConfig.sentenceType}
            onChange={(_, value: SentenceType | null) => {
              if (value) session.setPendingSentenceType(value);
            }}
            sx={{ mb: 3, flexWrap: "wrap" }}
          >
            {SENTENCE_TYPE_OPTIONS.map((option) => (
              <ToggleButton key={option.id} value={option.id}>
                {option.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>

          <Button
            variant="contained"
            disabled={!session.canStartSession}
            onClick={handleStartSession}
          >
            Iniciar sesión
          </Button>
        </Box>
      )}

      {(session.phase === "words" || session.phase === "verbs") &&
        session.currentItem &&
        session.config && (
          <Box sx={{ maxWidth: 640 }}>
            <Typography sx={{ fontWeight: 600, mb: 1 }}>
              {exerciseLabel} ({session.currentIndex + 1}/{session.totalItems})
            </Typography>
            <LinearProgress
              variant="determinate"
              value={progressValue}
              sx={{ mb: 3, height: 6, borderRadius: 1 }}
            />

            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {session.currentItem.term}
              </Typography>
              <Chip
                label={session.currentItem.kind === "word" ? "Palabra" : "Verbo"}
                size="small"
              />
            </Box>

            <Typography sx={{ color: "text.secondary", mb: 3 }}>
              {getTenseLabel(session.config.tense)} ·{" "}
              {getSentenceTypeLabel(session.config.sentenceType)}
            </Typography>

            {session.step === "meaning" && (
              <MeaningPhase
                meaningInput={meaningInput}
                onMeaningInputChange={setMeaningInput}
                feedback={session.feedback}
                canReveal={session.canRevealMeaning}
                revealed={session.revealed.meaning}
                translation={session.currentItem.translation}
                onCheck={() => session.submitMeaning(meaningInput)}
                onReveal={session.revealMeaning}
                onContinue={session.continueToSentence}
              />
            )}

            {session.step === "sentence" && (
              <SentencePhase
                sentenceInput={sentenceInput}
                onSentenceInputChange={setSentenceInput}
                feedback={session.feedback}
                canReveal={session.canRevealSentence}
                revealed={session.revealed.sentence}
                exampleSentence={session.exampleSentence}
                tenseLabel={getTenseLabel(session.config.tense)}
                sentenceTypeLabel={getSentenceTypeLabel(
                  session.config.sentenceType,
                )}
                term={session.currentItem.term}
                onCheck={() => session.submitSentence(sentenceInput)}
                onReveal={session.revealSentence}
                onContinue={session.continueAfterSentence}
              />
            )}
          </Box>
        )}

      {session.phase === "complete" && (
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
            Sesión completada
          </Typography>
          <Typography sx={{ color: "text.secondary", mb: 3 }}>
            Completaste los 5 ejercicios de palabras y los 5 de verbos.
          </Typography>
          <Button variant="contained" onClick={handleRestart}>
            Nueva sesión
          </Button>
        </Box>
      )}
    </Box>
  );
};

type MeaningPhaseProps = {
  meaningInput: string;
  onMeaningInputChange: (value: string) => void;
  feedback: string;
  canReveal: boolean;
  revealed: boolean;
  translation: string;
  onCheck: () => void;
  onReveal: () => void;
  onContinue: () => void;
};

const MeaningPhase = ({
  meaningInput,
  onMeaningInputChange,
  feedback,
  canReveal,
  revealed,
  translation,
  onCheck,
  onReveal,
  onContinue,
}: MeaningPhaseProps) => (
  <Box>
    <Typography sx={{ mb: 2 }}>Escribe el significado en español.</Typography>
    <TextField
      fullWidth
      value={meaningInput}
      onChange={(event) => onMeaningInputChange(event.target.value)}
      placeholder="Significado en español"
      sx={{ mb: 2 }}
    />
    {!revealed && (
      <Button variant="contained" onClick={onCheck}>
        Comprobar
      </Button>
    )}
    {feedback && !revealed && (
      <Typography sx={{ color: "error.main", mt: 2 }}>{feedback}</Typography>
    )}
    {canReveal && (
      <Button sx={{ mt: 2, display: "block" }} onClick={onReveal}>
        Ver respuesta
      </Button>
    )}
    {revealed && (
      <Box sx={{ mt: 2 }}>
        <Typography sx={{ color: "success.main", mb: 2 }}>
          Respuesta: {translation}
        </Typography>
        <Button variant="contained" onClick={onContinue}>
          Continuar
        </Button>
      </Box>
    )}
  </Box>
);

type SentencePhaseProps = {
  sentenceInput: string;
  onSentenceInputChange: (value: string) => void;
  feedback: string;
  canReveal: boolean;
  revealed: boolean;
  exampleSentence: string;
  tenseLabel: string;
  sentenceTypeLabel: string;
  term: string;
  onCheck: () => void;
  onReveal: () => void;
  onContinue: () => void;
};

const SentencePhase = ({
  sentenceInput,
  onSentenceInputChange,
  feedback,
  canReveal,
  revealed,
  exampleSentence,
  tenseLabel,
  sentenceTypeLabel,
  term,
  onCheck,
  onReveal,
  onContinue,
}: SentencePhaseProps) => (
  <Box>
    <Typography sx={{ mb: 2 }}>
      Escribe una oración en <strong>{tenseLabel}</strong>, forma{" "}
      <strong>{sentenceTypeLabel.toLowerCase()}</strong>, usando{" "}
      <strong>{term}</strong>.
    </Typography>
    <TextField
      fullWidth
      multiline
      minRows={3}
      value={sentenceInput}
      onChange={(event) => onSentenceInputChange(event.target.value)}
      placeholder="Tu oración en inglés"
      sx={{ mb: 2 }}
    />
    {!revealed && (
      <Button variant="contained" onClick={onCheck}>
        Comprobar
      </Button>
    )}
    {feedback && !revealed && (
      <Typography sx={{ color: "error.main", mt: 2 }}>{feedback}</Typography>
    )}
    {canReveal && (
      <Button sx={{ mt: 2, display: "block" }} onClick={onReveal}>
        Ver ejemplo
      </Button>
    )}
    {revealed && (
      <Box sx={{ mt: 2 }}>
        <Typography sx={{ color: "success.main", mb: 2 }}>
          Ejemplo: {exampleSentence}
        </Typography>
        <Button variant="contained" onClick={onContinue}>
          Continuar
        </Button>
      </Box>
    )}
  </Box>
);
