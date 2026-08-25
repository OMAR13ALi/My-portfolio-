import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("renders the core homepage structure accessibly", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(
    "Omar Ali | Software, Network & AI Engineer",
  );
  await expect(
    page.getByRole("heading", { level: 1, name: "OMAR ALI" }),
  ).toBeVisible();
  await expect(page.getByRole("main")).toBeVisible();

  const accessibilityScan = await new AxeBuilder({ page }).analyze();
  const seriousViolations = accessibilityScan.violations.filter(
    (violation) =>
      violation.impact === "serious" || violation.impact === "critical",
  );

  expect(seriousViolations).toEqual([]);
});

test("supports skip navigation and valid stable anchors", async ({ page }) => {
  await page.goto("/");

  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();

  for (const anchor of [
    "home",
    "identity",
    "work",
    "stack",
    "network",
    "ai",
    "experience",
    "about",
    "contact",
  ]) {
    await expect(page.locator(`#${anchor}`)).toHaveCount(1);
  }

  const viewportWidth = page.viewportSize()?.width ?? 1280;
  if (viewportWidth < 960) {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page
      .getByRole("dialog", { name: "Navigation menu" })
      .getByRole("link", { name: "Work" })
      .click();
  } else {
    await page
      .getByRole("navigation", { name: "Primary navigation" })
      .getByRole("link", { name: "Work" })
      .click();
  }
  await expect(page).toHaveURL(/#work$/);
});

test("keeps the 320px shell usable with keyboard navigation", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");

  const menuTrigger = page.getByRole("button", {
    name: "Open navigation menu",
  });
  await menuTrigger.click();

  const menu = page.getByRole("dialog", { name: "Navigation menu" });
  await expect(menu).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Close navigation menu" }),
  ).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(menuTrigger).toBeFocused();

  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(horizontalOverflow).toBeLessThanOrEqual(1);
});

test("presents the complete static project and stack story across target widths", async ({
  page,
}) => {
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 1366, height: 768 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 1, name: "OMAR ALI" }),
    ).toBeVisible();
    await expect(page.getByText("Software x Networks x AI").first()).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Explore selected work/i }),
    ).toBeVisible();

    const projectTitles = page.locator("#work .project-case-study h3");
    await expect(projectTitles).toHaveText([
      "MINSAT",
      "FoodSense",
      "AD Bot",
      "CV Analyzer",
    ]);
    await expect(
      page.locator("#work").getByText("Conceptual", { exact: true }),
    ).toHaveCount(4);
    await expect(
      page.getByRole("heading", {
        level: 3,
        name: "One engineer. Three connected domains.",
      }),
    ).toBeVisible();
    await expect(page.locator("#stack [data-stack-group]")).toHaveCount(4);

    for (const architecture of await page.locator(".project-architecture").all()) {
      const bounds = await architecture.boundingBox();
      expect(bounds).not.toBeNull();
      expect(bounds?.x ?? -1).toBeGreaterThanOrEqual(0);
      expect((bounds?.x ?? 0) + (bounds?.width ?? 0)).toBeLessThanOrEqual(
        viewport.width + 1,
      );
    }

    const desktopGraph = page.locator(".engineering-graph__desktop");
    const mobileGraph = page.locator(".engineering-graph__mobile");

    if (viewport.width >= 768) {
      await expect(desktopGraph).toBeVisible();
      await expect(mobileGraph).toBeHidden();
    } else {
      await expect(desktopGraph).toBeHidden();
      await expect(mobileGraph).toBeVisible();
    }

    const horizontalOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(horizontalOverflow).toBeLessThanOrEqual(1);
  }
});

test("renders the complete static content and only safe direct links", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 2, name: "Network lab" }),
  ).toBeVisible();
  const terminal = page.getByLabel("Portfolio terminal");
  await expect(
    terminal.getByRole("textbox", { name: "Terminal command" }),
  ).toBeVisible();
  await expect(terminal.locator(".terminal-command-chips button")).toHaveText([
    "help",
    "whoami",
    "projects",
    "network",
    "ai",
    "contact",
  ]);

  const ragStages = page.locator(".rag-pipeline__stages strong");
  await expect(ragStages).toHaveText([
    "Documents",
    "Chunks",
    "Embeddings",
    "Vector Store",
    "Retrieval",
    "Local LLM",
    "Response",
  ]);
  await expect(page.locator("#ai")).toContainText("Conceptual");

  await expect(page.locator("#experience .experience-entry h3")).toHaveText([
    "Final-Year Project Intern - MINSAT",
    "Part-time Software Engineer",
  ]);
  await expect(page.locator("#about h3")).toHaveText([
    "Education",
    "Certifications",
    "IEEE involvement",
    "Languages",
  ]);

  const email = page.locator(
    `#contact a[href="mailto:omaralienig@gmail.com"]`,
  );
  await expect(email).toBeVisible();
  await expect(
    page.locator('#contact a[href="https://github.com/OMAR13ALi"]'),
  ).toBeVisible();
  await expect(
    page.locator('#contact a[href="https://linkedin.com/in/omar13ali"]'),
  ).toBeVisible();

  const links = await page.locator("a[href]").evaluateAll((anchors) =>
    anchors.map((anchor) => ({
      href: anchor.getAttribute("href"),
      target: anchor.getAttribute("target"),
      rel: anchor.getAttribute("rel"),
    })),
  );

  for (const link of links) {
    expect(link.href).toBeTruthy();
    if (link.href?.startsWith("http")) {
      expect(link.href.startsWith("https://")).toBe(true);
      expect(link.target).toBe("_blank");
      expect(link.rel?.split(" ")).toEqual(
        expect.arrayContaining(["noopener", "noreferrer"]),
      );
    }
  }

  await expect(page.locator("#work a")).toHaveCount(0);
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  await expect(page.locator("#contact form")).toHaveCount(0);
});

test("contains wide terminal output without widening the mobile page", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/#network");

  const terminal = page.getByLabel("Portfolio terminal");
  await expect(terminal).toBeVisible();

  await terminal
    .getByRole("textbox", { name: "Terminal command" })
    .fill("projects");
  await terminal
    .getByRole("textbox", { name: "Terminal command" })
    .press("Enter");

  const overflow = await page.evaluate(() => ({
    page: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    terminal: (() => {
      const output = document.querySelector<HTMLElement>(
        "#network .terminal-window__output",
      );
      return output ? output.scrollWidth >= output.clientWidth : false;
    })(),
  }));

  expect(overflow.page).toBeLessThanOrEqual(1);
  expect(overflow.terminal).toBe(true);
});
