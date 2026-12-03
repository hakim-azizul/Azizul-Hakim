import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const scanDirs = ["src/data", "src/components"];
const assetPattern = /["'`](\/[A-Za-z0-9._\/-]+\.(?:png|jpe?g|webp|svg|pdf|ico))["'`]/g;

const sourceFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(ts|tsx)$/.test(entry.name)) sourceFiles.push(full);
  }
}
for (const dir of scanDirs) walk(path.join(root, dir));

const assets = new Set();
for (const file of sourceFiles) {
  const text = fs.readFileSync(file, "utf8");
  for (const match of text.matchAll(assetPattern)) assets.add(match[1]);
}

const missing = [];
for (const asset of assets) {
  const segments = asset.slice(1).split("/");
  let current = publicDir;
  let found = true;

  for (const segment of segments) {
    let entries;
    try {
      // readdirSync preserves real filesystem case; existsSync would not.
      entries = fs.readdirSync(current);
    } catch {
      found = false;
      break;
    }
    if (!entries.includes(segment)) {
      found = false;
      break;
    }
    current = path.join(current, segment);
  }

  if (!found) missing.push(asset);
}

if (missing.length > 0) {
  console.error("Missing asset path(s) under public/ (exact case required):");
  for (const asset of missing) console.error(`  ${asset}`);
  process.exit(1);
}

console.log(`Checked ${assets.size} asset path(s): all exist with exact case.`);
