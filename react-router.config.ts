import fs from "node:fs";
import path from "node:path";
import type { Config } from "@react-router/dev/config";
import { caseStudies } from "./src/site/caseStudies";

// Every page that gets its own static HTML file at build time, in English and in Spanish (/es/...).
// Anything not listed (the dev-only blog editor, unknown URLs) falls back to the client app.
const postsDir = path.join("src", "data", "posts");
const postIds = fs
  .readdirSync(postsDir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => (JSON.parse(fs.readFileSync(path.join(postsDir, f), "utf8")) as { id: string }).id);

export const englishPaths = [
  "/",
  "/projects",
  "/projects/games",
  ...caseStudies.map((c) => `/projects/${c.id}`),
  "/about",
  "/contact",
  "/cv",
  "/blog",
  ...postIds.map((id) => `/blog/${id}`),
];

export const allPaths = [...englishPaths, ...englishPaths.map((p) => (p === "/" ? "/es" : `/es${p}`))];

export default {
  appDirectory: "src",
  ssr: false,
  prerender: allPaths,
} satisfies Config;
