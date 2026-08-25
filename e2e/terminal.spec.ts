import { expect, test, type Locator } from "@playwright/test";

test("runs every closed command and keeps output local and reachable", async ({
  page,
}) => {
  await page.goto("/#network");

  const terminal = page.getByLabel("Portfolio terminal");
  const input = terminal.getByRole("textbox", { name: "Terminal command" });
  const history = terminal.getByLabel("Terminal history");

  const expectations = [
    ["help", "List available commands and examples."],
    ["whoami", "Omar Ali"],
    ["skills", "Networking & Infrastructure"],
    ["projects", "CV Analyzer"],
    ["experience", "Orange Tunisia"],
    ["certifications", "CCNA"],
    ["network", "Cisco CLI"],
    ["ai", "AI full-stack development"],
    ["contact", "GitHub"],
  ] as const;

  for (const [command, output] of expectations) {
    await input.fill(command);
    await input.press("Enter");
    await expect(history).toContainText(`omar@portfolio:~$ ${command}`);
    await expect(history).toContainText(output);
  }

  const github = history.getByRole("link", { name: /GitHub/i });
  await expect(github).toHaveAttribute("href", "https://github.com/OMAR13ALi");
  await expect(github).toHaveAttribute("target", "_blank");

  await input.fill("deploy --production");
  await input.press("Enter");
  await expect(history).toContainText(
    "Command not found: deploy --production. Type help to list available commands.",
  );

  await input.fill("clear");
  await input.press("Enter");
  await expect(history).toBeEmpty();
  await expect(terminal.getByRole("status")).toHaveText(
    "Terminal history cleared.",
  );
});

test("supports touch suggestions, history keys, and bounded internal overflow", async ({
  page,
}) => {
  await page.goto("/#network");

  const terminal = page.getByLabel("Portfolio terminal");
  const input = terminal.getByRole("textbox", { name: "Terminal command" });
  const history = terminal.getByLabel("Terminal history");

  await terminal.getByRole("button", { name: "Run projects" }).click();
  await expect(history).toContainText("MINSAT");
  await expect(input).toBeFocused();

  await input.fill("who");
  await input.press("ArrowUp");
  await expect(input).toHaveValue("projects");
  await input.press("ArrowDown");
  await expect(input).toHaveValue("who");

  for (let index = 0; index < 8; index += 1) {
    await input.fill("projects");
    await input.press("Enter");
  }

  const containment = await page.evaluate(() => {
    const output = document.querySelector<HTMLElement>(
      "#network .terminal-window__output",
    );
    return {
      pageOverflow:
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
      outputScrolls: Boolean(output && output.scrollHeight > output.clientHeight),
    };
  });

  expect(containment.pageOverflow).toBeLessThanOrEqual(1);
  expect(containment.outputScrolls).toBe(true);
});

test("opens from Hero and navigation, traps focus, and restores it on close", async ({
  page,
}) => {
  await page.goto("/");

  const heroTrigger = page.locator("#home").getByRole("button", {
    name: "Open terminal",
  });
  await heroTrigger.click();

  let dialog = page.getByRole("dialog", { name: "Portfolio terminal" });
  let input = dialog.getByRole("textbox", { name: "Terminal command" });
  await expect(input).toBeFocused();
  await input.fill("whoami");
  await input.press("Enter");
  await expect(dialog.getByLabel("Terminal history")).toContainText("Omar Ali");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(heroTrigger).toBeFocused();

  const viewportWidth = page.viewportSize()?.width ?? 1280;
  let navigationRestoreTarget: Locator;

  if (viewportWidth < 960) {
    navigationRestoreTarget = page.getByRole("button", {
      name: "Open navigation menu",
    });
    await navigationRestoreTarget.click();
    await page
      .getByRole("dialog", { name: "Navigation menu" })
      .getByRole("button", { name: "Open terminal" })
      .click();
  } else {
    navigationRestoreTarget = page
      .getByRole("navigation", { name: "Primary navigation" })
      .getByRole("button", { name: "Open terminal" });
    await navigationRestoreTarget.click();
  }

  dialog = page.getByRole("dialog", { name: "Portfolio terminal" });
  input = dialog.getByRole("textbox", { name: "Terminal command" });
  await expect(input).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "Close terminal" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(navigationRestoreTarget).toBeFocused();
});
