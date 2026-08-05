import { STORIES } from "@/app/features/guided-stories/data/storiesData";
import { useStoryStore } from "@/app/features/guided-stories/store/useStoryStore";

describe("useStoryStore", () => {
  beforeEach(() => {
    useStoryStore.getState().resetStory();
  });

  it("advances currentQuestionIndex from 0 to 1 via nextQuestion", () => {
    const story = STORIES[0];
    expect(story).toBeDefined();

    useStoryStore.getState().selectStory(story!);
    expect(useStoryStore.getState().currentQuestionIndex).toBe(0);

    useStoryStore.getState().nextQuestion();
    expect(useStoryStore.getState().currentQuestionIndex).toBe(1);
  });
});
