import type { BlogPost } from "../types/post";

const modules = import.meta.glob("./posts/*.json", { eager: true }) as Record<
  string,
  { default: BlogPost }
>;

export const blogPosts: BlogPost[] = Object.values(modules)
  .map((mod) => mod.default)
  .sort((a, b) => b.date.localeCompare(a.date));

export const categories: string[] = Array.from(
  new Set(blogPosts.map((post) => post.category))
).sort();
