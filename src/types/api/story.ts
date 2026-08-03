export type StoryEvalRequest = {
  storyTitle: string;
  question: string;
  userResponse: string;
};

export type StoryEvalResult = {
  isCorrect: boolean;
  explanation: string;
  naturalVersion: string;
};

export type StoryEvalResponse = StoryEvalResult;
