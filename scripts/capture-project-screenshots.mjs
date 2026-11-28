import fs from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const projectsFile = path.join(rootDir, "src", "data", "projects.ts");
const outputDir = path.join(rootDir, "public", "project-screenshots");

function parseArgs(argv) {
  const filters = {
    slug: undefined,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--slug") {
      filters.slug = argv[i + 1];
      i++;
      continue;
    }

    if (arg.startsWith("--slug=")) {
      filters.slug = arg.slice("--slug=".length);
    }
  }

  return filters;
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function loadProjects() {
  const source = await fs.readFile(projectsFile, "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
    fileName: projectsFile,
  });

  const exports = {};
  const sandbox = {
    exports,
    module: { exports },
    console,
  };

  vm.runInNewContext(compiled.outputText, sandbox, {
    filename: projectsFile,
  });

  const projects = sandbox.module.exports.projects ?? sandbox.exports.projects;

  if (!Array.isArray(projects)) {
    throw new Error(`Could not load projects from ${projectsFile}`);
  }

  return projects;
}

function screenshotPathFor(project) {
  return path.join(outputDir, `${project.slug}.png`);
}

function publicPathToFile(publicPath) {
  return path.join(rootDir, "public", publicPath.replace(/^\//, ""));
}

async function launchChromium() {
  try {
    return await chromium.launch({
      headless: true,
      args: ["--disable-gpu", "--disable-dev-shm-usage"],
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    if (!message.includes("Executable doesn't exist")) {
      throw error;
    }

    console.log("[setup] Chromium is missing. Installing Playwright Chromium...");
    const cliPath = path.join(rootDir, "node_modules", "playwright", "cli.js");
    const install = spawnSync(process.execPath, [cliPath, "install", "chromium"], {
      cwd: rootDir,
      stdio: "inherit",
    });

    if (install.status !== 0) {
      throw new Error("Failed to install Playwright Chromium.");
    }

    return chromium.launch({
      headless: true,
      args: ["--disable-gpu", "--disable-dev-shm-usage"],
    });
  }
}

async function captureProject(page, project) {
  const outputPath = screenshotPathFor(project);

  await page.goto(project.liveUrl, {
    waitUntil: "domcontentloaded",
    timeout: 45000,
  });

  try {
    await page.waitForLoadState("networkidle", { timeout: 15000 });
  } catch (error) {
    console.log(
      `[wait] ${project.slug}: networkidle timed out, continuing after domcontentloaded.`
    );
  }

  await page.waitForTimeout(1500);
  await page.screenshot({
    path: outputPath,
    fullPage: false,
  });

  console.log(`[captured] ${project.slug}: ${outputPath}`);
}

async function captureCowboy2050(page, project) {
  const captures = [
    { path: project.screenshot, hash: "" },
    { path: "/project-screenshots/cowboy-2050-hero.png", hash: "" },
    { path: "/project-screenshots/cowboy-2050-edit.png", hash: "#current-edit" },
    { path: "/project-screenshots/cowboy-2050-wanted.png", hash: "#wanted" },
    { path: "/project-screenshots/cowboy-2050-visit.png", hash: "#visit" },
  ].filter((capture) => Boolean(capture.path));

  for (const capture of captures) {
    const outputPath = publicPathToFile(capture.path);
    const targetUrl = `${project.liveUrl}${capture.hash}`;

    await page.goto(targetUrl, {
      waitUntil: "domcontentloaded",
      timeout: 45000,
    });

    try {
      await page.waitForLoadState("networkidle", { timeout: 15000 });
    } catch (error) {
      console.log(
        `[wait] ${project.slug}${capture.hash}: networkidle timed out, continuing after domcontentloaded.`
      );
    }

    await page.waitForTimeout(1800);
    await page.screenshot({
      path: outputPath,
      fullPage: false,
    });

    console.log(`[captured] ${project.slug}${capture.hash}: ${outputPath}`);
  }
}

async function main() {
  const filters = parseArgs(process.argv.slice(2));
  let projects = await loadProjects();

  if (filters.slug) {
    const requestedSlug = slugify(filters.slug);
    projects = projects.filter(
      (project) =>
        project.slug === requestedSlug || slugify(project.title) === requestedSlug
    );

    if (!projects.length) {
      throw new Error(`No project found for slug "${filters.slug}".`);
    }
  }

  await fs.mkdir(outputDir, { recursive: true });

  const browser = await launchChromium();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  const results = {
    captured: [],
    skipped: [],
    failed: [],
  };

  try {
    for (const project of projects) {
      if (!project.liveUrl) {
        console.log(`[skipped] ${project.slug}: no liveUrl`);
        results.skipped.push(project);
        continue;
      }

      console.log(`[capture] ${project.slug}: ${project.liveUrl}`);

      try {
        if (project.slug === "cowboy-2050") {
          await captureCowboy2050(page, project);
        } else {
          await captureProject(page, project);
        }
        results.captured.push(project);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Unknown screenshot error";
        console.error(`[failed] ${project.slug}: ${project.liveUrl}`);
        console.error(`         ${message}`);
        results.failed.push({ project, message });
      }
    }
  } finally {
    await browser.close();
  }

  console.log("");
  console.log("Screenshot capture summary");
  console.log(`captured count: ${results.captured.length}`);
  console.log(`skipped count: ${results.skipped.length}`);
  console.log(`failed count: ${results.failed.length}`);
  console.log(`output directory: ${outputDir}`);

  if (results.failed.length > 0) {
    console.log("");
    console.log("Failed URLs");
    for (const { project, message } of results.failed) {
      console.log(`- ${project.slug}: ${project.liveUrl} (${message})`);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
