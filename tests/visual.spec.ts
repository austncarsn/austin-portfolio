import type { Page } from "@playwright/test";
import { expect, test } from "@playwright/test";

const caseStudyRoute = "/work/promptvault";

async function setTheme(page: Page, theme: "light" | "dark") {
  await page.addInitScript((currentTheme: string) => {
    window.localStorage.setItem("theme", currentTheme);
  }, theme);
}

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

async function capture(page: Page, route: string, snapshotName: string) {
  await page.goto(route, { waitUntil: "load" });
  await expect(page.locator("main.app-shell")).toBeVisible();
  await disableMotion(page);
  await page.waitForTimeout(250);
  await expect(page).toHaveScreenshot(`${snapshotName}.png`, {
    fullPage: true,
    maxDiffPixelRatio: 0.02,
  });
}

async function runSnapshotTest(page: Page, route: string, snapshotName: string) {
  await capture(page, route, snapshotName);
}

test.describe("visual regression", () => {
  test("homepage light desktop", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      baseURL: "http://127.0.0.1:5173",
    });
    const page = await context.newPage();
    await setTheme(page, "light");
    await runSnapshotTest(page, "/", "homepage-light-desktop");
    await context.close();
  });

  test("homepage dark desktop", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      baseURL: "http://127.0.0.1:5173",
    });
    const page = await context.newPage();
    await setTheme(page, "dark");
    await runSnapshotTest(page, "/", "homepage-dark-desktop");
    await context.close();
  });

  test("homepage light mobile", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      baseURL: "http://127.0.0.1:5173",
    });
    const page = await context.newPage();
    await setTheme(page, "light");
    await runSnapshotTest(page, "/", "homepage-light-mobile");
    await context.close();
  });

  test("homepage dark mobile", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      baseURL: "http://127.0.0.1:5173",
    });
    const page = await context.newPage();
    await setTheme(page, "dark");
    await runSnapshotTest(page, "/", "homepage-dark-mobile");
    await context.close();
  });

  test("playbook light mobile", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      baseURL: "http://127.0.0.1:5173",
    });
    const page = await context.newPage();
    await setTheme(page, "light");
    await runSnapshotTest(page, "/playbook", "playbook-light-mobile");
    await context.close();
  });

  test("playbook dark mobile", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      baseURL: "http://127.0.0.1:5173",
    });
    const page = await context.newPage();
    await setTheme(page, "dark");
    await runSnapshotTest(page, "/playbook", "playbook-dark-mobile");
    await context.close();
  });

  test("case study light desktop", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      baseURL: "http://127.0.0.1:5173",
    });
    const page = await context.newPage();
    await setTheme(page, "light");
    await runSnapshotTest(page, caseStudyRoute, "case-study-light-desktop");
    await context.close();
  });

  test("case study dark desktop", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      baseURL: "http://127.0.0.1:5173",
    });
    const page = await context.newPage();
    await setTheme(page, "dark");
    await runSnapshotTest(page, caseStudyRoute, "case-study-dark-desktop");
    await context.close();
  });

  test("playbook light desktop", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      baseURL: "http://127.0.0.1:5173",
    });
    const page = await context.newPage();
    await setTheme(page, "light");
    await runSnapshotTest(page, "/playbook", "playbook-light-desktop");
    await context.close();
  });

  test("playbook dark desktop", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      baseURL: "http://127.0.0.1:5173",
    });
    const page = await context.newPage();
    await setTheme(page, "dark");
    await runSnapshotTest(page, "/playbook", "playbook-dark-desktop");
    await context.close();
  });
});
