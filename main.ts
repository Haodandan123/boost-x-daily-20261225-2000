// Entry point for the make.fun Boost X daily bounty submission.
// Reads POSTS.json next to this file and sanity-checks the post links.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(data.posts)) {
  throw new Error("POSTS.json must contain a posts array");
}

const posts = data.posts.map(String);
const statusUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const seen = new Set<string>();
for (const url of posts) {
  if (!statusUrl.test(url)) {
    throw new Error(`Not an X status URL: ${url}`);
  }
  if (seen.has(url)) {
    throw new Error(`Duplicate post URL: ${url}`);
  }
  seen.add(url);
}
if (posts.length === 0 || posts.length > 4) {
  throw new Error(`Expected 1-4 posts, got ${posts.length}`);
}
console.log(`Boost X entry: ${posts.length} post(s), all links valid`);
for (const url of posts) {
  console.log(`- ${url}`);
}
