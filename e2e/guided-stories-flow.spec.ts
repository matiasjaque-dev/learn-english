import { expect, test } from "@playwright/test";

const MOCK_EXPLANATION =
  "Great introduction — clear name and tech stack.";
const MOCK_NATURAL =
  "Hi, my name is Alex and I usually work with React and TypeScript.";

test("guided stories: select Self-Introduction, answer, see feedback", async ({
  page,
}) => {
  await page.route("**/api/guided-stories/evaluate", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        isCorrect: true,
        explanation: MOCK_EXPLANATION,
        naturalVersion: MOCK_NATURAL,
      }),
    });
  });

  await page.goto("/guided-stories");

  await page.getByText("Professional Self-Introduction").click();

  await page
    .getByPlaceholder("Escribe tu respuesta en inglés…")
    .fill(
      "My name is Alex and I usually work with React and TypeScript.",
    );

  await page.getByRole("button", { name: "Evaluar respuesta" }).click();

  await expect(page.getByText(MOCK_EXPLANATION)).toBeVisible();
  await expect(page.getByText(/Versión natural:/)).toBeVisible();
  await expect(page.getByText(MOCK_NATURAL)).toBeVisible();
});
