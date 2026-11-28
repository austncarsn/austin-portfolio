import type { Page } from "@playwright/test";
import { expect, test } from "@playwright/test";

async function disableMotion(page: Page) {
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
      }
    `,
  });
}

test.describe("header and hero focus", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    await disableMotion(page);
    await page.waitForTimeout(150);
  });

  test("header snapshot", async ({ page }) => {
    await expect(page.locator("header.site-header")).toHaveScreenshot("header-focus.png", {
      maxDiffPixelRatio: 0.02,
    });
  });

  test("hero snapshot", async ({ page }) => {
    await expect(page.locator("section.hero")).toHaveScreenshot("hero-focus.png", {
      maxDiffPixelRatio: 0.02,
    });
  });
});
