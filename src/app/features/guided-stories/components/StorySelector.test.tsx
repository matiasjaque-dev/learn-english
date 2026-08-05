import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "@mui/material/styles";
import { StorySelector } from "@/app/features/guided-stories/components/StorySelector";
import { STORIES } from "@/app/features/guided-stories/data/storiesData";
import { darkTheme } from "@/app/theme/theme";

const renderStorySelector = (onSelect = jest.fn()) => {
  render(
    <ThemeProvider theme={darkTheme}>
      <StorySelector onSelect={onSelect} />
    </ThemeProvider>,
  );
  return onSelect;
};

describe("StorySelector", () => {
  it("renders a card for each story with title and question count", () => {
    renderStorySelector();

    for (const story of STORIES) {
      expect(screen.getByText(story.title)).toBeInTheDocument();
      expect(screen.getByText(story.description)).toBeInTheDocument();
    }

    expect(screen.getAllByText("3 preguntas")).toHaveLength(STORIES.length);
  });

  it("calls onSelect with the clicked story", async () => {
    const user = userEvent.setup();
    const onSelect = renderStorySelector();
    const firstStory = STORIES[0]!;

    await user.click(screen.getByText(firstStory.title));

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(firstStory);
  });
});
