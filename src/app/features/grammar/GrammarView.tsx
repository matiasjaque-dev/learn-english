"use client";

import { Box, Typography } from "@mui/material";
import { ExerciseHeader } from "@/app/features/grammar/components/ExerciseHeader";
import { GrammarSetup } from "@/app/features/grammar/components/GrammarSetup";
import { MeaningStep } from "@/app/features/grammar/components/MeaningStep";
import { SentenceStep } from "@/app/features/grammar/components/SentenceStep";
import { SessionComplete } from "@/app/features/grammar/components/SessionComplete";
import { getSentenceTypeLabel } from "@/app/features/grammar/constants/sentenceTypes";
import { getTenseLabel } from "@/app/features/grammar/constants/tenses";
import { useGrammarSession } from "@/app/features/grammar/hooks/useGrammarSession";

export const GrammarView = () => {
  const session = useGrammarSession();

  const exerciseLabel =
    session.phase === "words"
      ? "Ejercicio 1 — Palabras"
      : "Ejercicio 2 — Verbos";

  const itemKey = `${session.phase}-${session.currentIndex}`;

  return (
    <Box>
      <Typography
        variant="h4"
        sx={{ fontWeight: 700, mb: 1, fontSize: { xs: "1.5rem", md: "2.125rem" } }}
      >
        Grammar Capsules
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 4 }}>
        Practica significados y oraciones con tiempos verbales en contexto
        técnico.
      </Typography>

      {session.phase === "setup" && (
        <GrammarSetup
          tense={session.pendingConfig.tense}
          sentenceType={session.pendingConfig.sentenceType}
          canStart={session.canStartSession}
          onTenseChange={session.setPendingTense}
          onSentenceTypeChange={session.setPendingSentenceType}
          onStart={session.startSession}
        />
      )}

      {(session.phase === "words" || session.phase === "verbs") &&
        session.currentItem &&
        session.config && (
          <Box sx={{ maxWidth: 640 }}>
            <ExerciseHeader
              exerciseLabel={exerciseLabel}
              currentIndex={session.currentIndex}
              totalItems={session.totalItems}
              term={session.currentItem.term}
              kind={session.currentItem.kind}
              tenseLabel={getTenseLabel(session.config.tense)}
              sentenceTypeLabel={getSentenceTypeLabel(
                session.config.sentenceType,
              )}
            />

            {session.step === "meaning" && (
              <MeaningStep
                key={`meaning-${itemKey}`}
                feedback={session.feedback}
                canReveal={session.canRevealMeaning}
                revealed={session.revealed.meaning}
                translation={session.currentItem.translation}
                onSubmit={session.submitMeaning}
                onReveal={session.revealMeaning}
                onContinue={session.continueToSentence}
              />
            )}

            {session.step === "sentence" && (
              <SentenceStep
                key={`sentence-${itemKey}`}
                feedback={session.feedback}
                canReveal={session.canRevealSentence}
                revealed={session.revealed.sentence}
                exampleSentence={session.exampleSentence}
                tenseLabel={getTenseLabel(session.config.tense)}
                sentenceTypeLabel={getSentenceTypeLabel(
                  session.config.sentenceType,
                )}
                term={session.currentItem.term}
                onSubmit={session.submitSentence}
                onReveal={session.revealSentence}
                onContinue={session.continueAfterSentence}
              />
            )}
          </Box>
        )}

      {session.phase === "complete" && (
        <SessionComplete onRestart={session.restartSession} />
      )}
    </Box>
  );
};
