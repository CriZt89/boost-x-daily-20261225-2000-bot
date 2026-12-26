import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");
const outputDir = process.env.OUTPUT_DIR || "/output";

// Validate the entry contract: root object with a "posts" array (1-4 entries
// once the verified reply links land; empty placeholder until then).
const data = JSON.parse(readFileSync(source, "utf8"));
if (!data || typeof data !== "object" || !Array.isArray(data.posts)) {
  throw new Error('POSTS.json must be an object with a "posts" array');
}
if (data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must contain 1 to 4 posts");
}
const postUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
const seen = new Set();
for (const post of data.posts) {
  if (typeof post !== "string" || !postUrl.test(post)) {
    throw new Error(`Invalid post address: ${post}`);
  }
  if (seen.has(post)) {
    throw new Error(`Duplicate post address: ${post}`);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
process.stdout.write(readFileSync(source, "utf8"));
