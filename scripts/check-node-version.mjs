const REQUIRED_RANGES = [
  { major: 20, minor: 19, patch: 0 },
  { major: 22, minor: 12, patch: 0 },
];

function isSupported(version) {
  const current = version.split(".").map((part) => Number.parseInt(part, 10));
  const [major, minor, patch] = current;

  if (Number.isNaN(major) || Number.isNaN(minor) || Number.isNaN(patch)) {
    return false;
  }

  if (major > 22) return true;

  return REQUIRED_RANGES.some((required) => {
    if (major !== required.major) return false;
    if (minor > required.minor) return true;
    if (minor < required.minor) return false;
    return patch >= required.patch;
  });
}

const currentVersion = process.versions.node;

if (!isSupported(currentVersion)) {
  console.error(
    [
      `Node.js ${currentVersion} is not supported by this Vite setup.`,
      "Please use Node.js 20.19+ or 22.12+ before running Vite commands.",
      "If you use nvm, try: nvm install 22.14.0 && nvm use 22.14.0",
    ].join("\n")
  );
  process.exit(1);
}
