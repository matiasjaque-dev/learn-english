import { create } from "zustand";
import type {
  Story,
  StoryAnswer,
  StoryFeedback,
  StoryPhase,
} from "@/app/features/guided-stories/types/story";

export const MAX_ATTEMPTS_PER_QUESTION = 2;

type StoryState = {
  activeStory: Story | null;
  currentQuestionIndex: number;
  answersHistory: StoryAnswer[];
  isLoading: boolean;
  isCompleted: boolean;
  lastFeedback: StoryFeedback | null;
  phase: StoryPhase;
  attemptCount: number;
  lastSubmittedText: string | null;
  selectStory: (story: Story) => void;
  setLoading: (status: boolean) => void;
  recordAnswer: (userResponse: string, feedback: StoryFeedback) => void;
  nextQuestion: () => void;
  resetStory: () => void;
};

const initialState = {
  activeStory: null as Story | null,
  currentQuestionIndex: 0,
  answersHistory: [] as StoryAnswer[],
  isLoading: false,
  isCompleted: false,
  lastFeedback: null as StoryFeedback | null,
  phase: "idle" as StoryPhase,
  attemptCount: 0,
  lastSubmittedText: null as string | null,
};

export const useStoryStore = create<StoryState>((set, get) => ({
  ...initialState,

  selectStory: (story) =>
    set({
      ...initialState,
      activeStory: story,
      phase: "answering",
    }),

  setLoading: (status) => set({ isLoading: status }),

  recordAnswer: (userResponse, feedback) => {
    const { activeStory, currentQuestionIndex, answersHistory, attemptCount } =
      get();
    if (!activeStory) return;

    const question = activeStory.questions[currentQuestionIndex];
    if (!question) return;

    const entry: StoryAnswer = { question, userResponse, feedback };
    const existingIndex = answersHistory.findIndex(
      (answer) => answer.question === question,
    );

    const nextHistory =
      existingIndex >= 0
        ? answersHistory.map((answer, index) =>
            index === existingIndex ? entry : answer,
          )
        : [...answersHistory, entry];

    set({
      answersHistory: nextHistory,
      lastFeedback: feedback,
      phase: "feedback",
      isLoading: false,
      attemptCount: attemptCount + 1,
      lastSubmittedText: userResponse,
    });
  },

  nextQuestion: () => {
    const { activeStory, currentQuestionIndex } = get();
    if (!activeStory) return;

    const isLast =
      currentQuestionIndex >= activeStory.questions.length - 1;

    if (isLast) {
      set({
        isCompleted: true,
        lastFeedback: null,
        phase: "idle",
        isLoading: false,
        attemptCount: 0,
        lastSubmittedText: null,
      });
      return;
    }

    set({
      currentQuestionIndex: currentQuestionIndex + 1,
      lastFeedback: null,
      phase: "answering",
      isLoading: false,
      attemptCount: 0,
      lastSubmittedText: null,
    });
  },

  resetStory: () => set({ ...initialState }),
}));
