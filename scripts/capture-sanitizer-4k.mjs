import { spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const targetHtml = path.join(rootDir, "public", "html-projects", "sanitizer.html");
const outputDir = path.join(rootDir, "public", "project-screenshots");
const outputFile = path.join(outputDir, "ai-text-sanitizer.png");

async function ensureChromium() {
  try {
    // try to launch to detect missing binary
    const browser = await chromium.launch({ headless: true });
    await browser.close();
    return;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (!message.includes("Executable doesn't exist")) {
      throw err;
    }

    console.log("[setup] Chromium missing. Installing Playwright Chromium...");
    const cliPath = path.join(rootDir, "node_modules", "playwright", "cli.js");
    const install = spawnSync(process.execPath, [cliPath, "install", "chromium"], {
      cwd: rootDir,
      stdio: "inherit",
    });

    if (install.status !== 0) {
      throw new Error("Failed to install Playwright Chromium.");
    }
  }
}

async function capture() {
  await fs.mkdir(outputDir, { recursive: true });
  await ensureChromium();

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 3840, height: 2160 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  const fileUrl = pathToFileURL(targetHtml).href;
  console.log("[capture] opening", fileUrl);

  await page.goto(fileUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
  try {
    await page.waitForLoadState("networkidle", { timeout: 15000 });
  } catch (err) {
    console.log("[wait] networkidle timed out, continuing.");
  }

  await page.waitForTimeout(1200);

  await page.screenshot({ path: outputFile, fullPage: false });
  console.log("[captured]", outputFile);

  await browser.close();
}

capture().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
