import { expect, test } from "@playwright/test";

test("keeps the complete recruiter path readable without JavaScript", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 1, name: "OMAR ALI" }),
  ).toBeVisible();
  await expect(page.locator("#identity")).toContainText(
    "Software x Networks x AI",
  );
  await expect(page.locator("#work .project-case-study h3")).toHaveText([
    "MINSAT",
    "FoodSense",
    "AD Bot",
    "CV Analyzer",
  ]);
  await expect(page.locator(".engineering-graph__summary")).toContainText(
    "MINSAT connects to all three domains",
  );
  await expect(page.locator("#experience")).toContainText("Orange Tunisia");
  await expect(page.locator("#experience")).toContainText("Koolny");
  await expect(page.locator("#about")).toContainText(
    "Engineering Degree in Communication and Network Engineering",
  );
  await expect(page.locator("#contact")).toContainText(
    "omaralienig@gmail.com",
  );

  await page.locator('footer a[href="#work"]').click();
  await expect(page).toHaveURL(/#work$/);

  const horizontalOverflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(horizontalOverflow).toBeLessThanOrEqual(1);
});
