"use client";

import { Box, Typography } from "@mui/material";
import { ExerciseHeader } from "@/app/features/grammar/components/ExerciseHeader";
import { ExerciseResponseStep } from "@/app/features/grammar/components/ExerciseResponseStep";
import { GrammarSetup } from "@/app/features/grammar/components/GrammarSetup";
import { MeaningStep } from "@/app/features/grammar/components/MeaningStep";
import { SessionComplete } from "@/app/features/grammar/components/SessionComplete";
import { getTenseLabel } from "@/app/features/grammar/constants/tenses";
import { useGrammarSession } from "@/app/features/grammar/hooks/useGrammarSession";

export const GrammarView = () => {
  const session = useGrammarSession();

  const exerciseLabel =
    session.config?.itemKind === "verb"
      ? "Práctica — Verbos"
      : "Práctica — Palabras";

  const itemKey = `practice-${session.currentIndex}`;

  return (
    <Box>
      <Typography
        variant="h4"
        sx={{ fontWeight: 700, mb: 1, fontSize: { xs: "1.5rem", md: "2.125rem" } }}
      >
        Grammar Capsules
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 4 }}>
        Practica significados y oraciones con tiempos verbales en contexto.
      </Typography>

      {session.phase === "setup" && (
        <>
          <GrammarSetup
            tense={session.pendingConfig.tense}
            itemKind={session.pendingConfig.itemKind}
            topic={session.pendingConfig.topic}
            canStart={session.canStartSession}
            onTenseChange={session.setPendingTense}
            onItemKindChange={session.setPendingItemKind}
            onTopicChange={session.setPendingTopic}
            onStart={session.startSession}
          />
          {session.feedback && (
            <Typography sx={{ color: "error.main", mt: 2 }}>
              {session.feedback}
            </Typography>
          )}
        </>
      )}

      {session.phase === "practice" &&
        session.currentExercise &&
        session.currentItem &&
        session.config && (
          <Box sx={{ maxWidth: 640 }}>
            <ExerciseHeader
              exerciseLabel={exerciseLabel}
              currentIndex={session.currentIndex}
              totalItems={session.totalItems}
              exercise={session.currentExercise}
              tenseLabel={getTenseLabel(session.config.tense)}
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
                onContinue={session.continueToResponse}
              />
            )}

            {session.step === "response" && (
              <ExerciseResponseStep
                key={`response-${itemKey}`}
                exercise={session.currentExercise}
                tense={session.config.tense}
                tenseLabel={getTenseLabel(session.config.tense)}
                feedback={session.feedback}
                feedbackSource={session.feedbackSource}
                isEvaluating={session.isEvaluating}
                aiEvalResult={session.aiEvalResult}
                canReveal={session.canRevealResponse}
                revealed={session.revealed.response}
                exampleSentence={session.exampleSentence}
                onSubmit={session.submitResponse}
                onReveal={session.revealResponse}
                onContinue={session.continueAfterResponse}
              />
            )}
          </Box>
        )}

      {session.phase === "complete" && session.config && (
        <SessionComplete
          exerciseCount={session.totalItems}
          itemKind={session.config.itemKind}
          onRestart={session.restartSession}
        />
      )}
    </Box>
  );
};
