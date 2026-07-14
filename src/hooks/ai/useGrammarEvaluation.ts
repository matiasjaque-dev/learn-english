import { useMutation } from "@tanstack/react-query";
import { evaluateGrammarSentence } from "@/app/features/grammar/lib/api/grammarEvalClient";
import type { GrammarEvalRequest } from "@/types/api/grammar";

export const useGrammarEvaluation = () =>
  useMutation({
    mutationKey: ["grammar", "evaluate"],
    mutationFn: (request: GrammarEvalRequest) =>
      evaluateGrammarSentence(request),
  });
