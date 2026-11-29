const currentVersion = process.versions.node;

if (Number(currentVersion.split('.')[0]) !== 24) {
  console.error(
    [
      `Node.js ${currentVersion} is not supported by this Vite setup.`,
      "Use Node.js 24 to match Vercel and the project checks.",
      "With nvm, run: nvm install && nvm use",
    ].join("\n")
  );
  process.exit(1);
}

console.info(`Using Node.js ${currentVersion} (project runtime: 24.x).`);
