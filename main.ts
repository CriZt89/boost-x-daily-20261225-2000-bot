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
if (data.posts.length > 4) {
  throw new Error("POSTS.json may contain at most 4 posts");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
process.stdout.write(readFileSync(source, "utf8"));
