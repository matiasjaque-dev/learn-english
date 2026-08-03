import { useMutation } from "@tanstack/react-query";
import { evaluateStoryAnswer } from "@/app/features/guided-stories/lib/api/storyEvalClient";
import type { StoryEvalRequest } from "@/types/api/story";

export const useStoryEvaluation = () =>
  useMutation({
    mutationKey: ["guided-stories", "evaluate"],
    mutationFn: (request: StoryEvalRequest) => evaluateStoryAnswer(request),
  });
