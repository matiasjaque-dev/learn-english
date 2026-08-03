export type StoryFeedback = {
  isCorrect: boolean;
  explanation: string;
  naturalVersion: string;
};

export type StoryAnswer = {
  question: string;
  userResponse: string;
  feedback: StoryFeedback;
};

export type Story = {
  id: string;
  title: string;
  description: string;
  questions: string[];
};

export type StoryPhase = "idle" | "answering" | "feedback";
