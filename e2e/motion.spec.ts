import { expect, test } from "@playwright/test";

test("plays the Hero boot once per session and supports skipping", async ({
  page,
}) => {
  await page.goto("/");

  const hero = page.locator(".hero-boot");
  const skip = page.getByRole("button", { name: /Skip intro/i });
  await expect(skip).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: "OMAR ALI" })).toBeVisible();

  await skip.click();
  await expect(hero).toHaveAttribute("data-boot-state", "ready");
  await page.reload();
  await expect(hero).toHaveAttribute("data-boot-state", "ready");
  await expect(skip).toHaveCount(0);

  await page.evaluate(() => window.sessionStorage.clear());
  await page.reload();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(hero).toHaveAttribute("data-boot-state", "ready");
});

test("emphasizes Identity domains without hiding their content", async ({
  page,
}) => {
  await page.goto("/#identity");

  const aiControl = page.getByRole("button", {
    name: "Emphasize AI domain",
  });
  await aiControl.click();

  await expect(aiControl).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('.identity-domain[data-domain="software"]')).toContainText(
    "Full-stack applications",
  );
  await expect(page.locator('.identity-domain[data-domain="network"]')).toContainText(
    "Communication networks",
  );
  await expect(page.locator('.identity-domain[data-domain="ai"]')).toContainText(
    "AI-assisted systems",
  );
});

test("restores verified engineering graph paths while scrolling both ways", async ({
  page,
}) => {
  await page.goto("/");
  const skip = page.getByRole("button", { name: /Skip intro/i });
  if (await skip.isVisible()) {
    await skip.click();
  }

  const graph = page.locator(".engineering-graph");
  const projectEdges: Record<string, readonly string[]> = {
    minsat: ["software-to-minsat", "network-to-minsat", "ai-to-minsat"],
    foodsense: ["software-to-foodsense", "ai-to-foodsense"],
    "ad-bot": ["software-to-ad-bot", "network-to-ad-bot"],
    "cv-analyzer": ["software-to-cv-analyzer", "ai-to-cv-analyzer"],
  };

  for (const [projectId, activeEdges] of Object.entries(projectEdges)) {
    await page.locator(`#project-${projectId}`).scrollIntoViewIfNeeded();
    await expect(graph).toHaveAttribute(
      "data-active-target",
      `project-${projectId}`,
    );
    for (const edgeId of activeEdges) {
      await expect(page.locator(`[data-edge-id="${edgeId}"]`)).toHaveAttribute(
        "data-state",
        "active",
      );
    }
  }

  await page.locator("#identity").scrollIntoViewIfNeeded();
  await expect(graph).toHaveAttribute("data-active-target", "identity");
  await expect(page.locator('[data-edge-id="omar-to-software"]')).toHaveAttribute(
    "data-state",
    "active",
  );
  await expect(page.locator('[data-edge-id="software-to-minsat"]')).toHaveAttribute(
    "data-state",
    "inactive",
  );
});

test("runs bounded diagram sequences and refreshes graph geometry", async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });

  await page.setViewportSize({ width: 1200, height: 800 });
  await page.goto("/#work");

  const architecture = page.locator(".project-architecture").first();
  await architecture.scrollIntoViewIfNeeded();
  await expect(architecture).toHaveAttribute("data-sequence", /running|complete/);

  const graph = page.locator(".engineering-graph");
  const firstRevision = Number(
    await graph.getAttribute("data-geometry-revision"),
  );
  await page.setViewportSize({ width: 820, height: 900 });
  await expect
    .poll(async () => Number(await graph.getAttribute("data-geometry-revision")))
    .toBeGreaterThan(firstRevision);
  await expect(page.locator(".engineering-graph__edges path")).toHaveCount(12);

  await page.evaluate(() => {
    document.documentElement.style.zoom = "2";
  });
  const endpointsAligned = await page
    .locator(".engineering-graph__edges path")
    .evaluateAll((paths) =>
      paths.every((path) => {
        const svgPath = path as SVGPathElement;
        const from = document.querySelector<SVGGElement>(
          `[data-node-id="${svgPath.dataset.from}"]`,
        );
        const to = document.querySelector<SVGGElement>(
          `[data-node-id="${svgPath.dataset.to}"]`,
        );
        const fromMatrix = from?.transform.baseVal.consolidate()?.matrix;
        const toMatrix = to?.transform.baseVal.consolidate()?.matrix;
        const start = svgPath.getPointAtLength(0);
        const end = svgPath.getPointAtLength(svgPath.getTotalLength());

        return Boolean(
          fromMatrix &&
            toMatrix &&
            Math.abs(start.x - fromMatrix.e) < 0.1 &&
            Math.abs(end.x - toMatrix.e) < 0.1 &&
            Math.abs(start.y - fromMatrix.f) === 31 &&
            Math.abs(end.y - toMatrix.f) === 31,
        );
      }),
    );
  expect(endpointsAligned).toBe(true);
  await page.evaluate(() => {
    document.documentElement.style.zoom = "1";
  });

  await page.locator("#ai").scrollIntoViewIfNeeded();
  await expect(page.locator(".rag-pipeline")).toHaveAttribute(
    "data-sequence",
    /running|complete/,
  );
  expect(consoleErrors).toEqual([]);
});

test("shows immediate complete states under reduced motion", async ({ page }) => {
  const pageErrors: string[] = [];
  const requestErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("requestfailed", (request) =>
    requestErrors.push(`${request.url()}: ${request.failure()?.errorText}`),
  );
  page.on("response", (response) => {
    if (response.status() >= 400) {
      requestErrors.push(`${response.url()}: ${response.status()}`);
    }
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForTimeout(500);

  expect(pageErrors).toEqual([]);
  expect(requestErrors).toEqual([]);
  const aiControl = page.getByRole("button", {
    name: "Emphasize AI domain",
  });
  await aiControl.click();
  await expect(aiControl).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: /Skip intro/i })).toHaveCount(0);
  await expect(page.locator(".hero-boot")).toHaveAttribute(
    "data-boot-state",
    "ready",
  );
  await expect(page.locator(".engineering-graph")).toHaveAttribute(
    "data-motion",
    "reduced",
  );
  await expect(page.locator(".project-architecture").first()).toHaveAttribute(
    "data-sequence",
    "complete",
  );
  await expect(page.locator(".rag-pipeline")).toHaveAttribute(
    "data-sequence",
    "complete",
  );
});
