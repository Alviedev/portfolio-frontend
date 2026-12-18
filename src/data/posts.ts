import type { BlogPost, PostLang } from "../types/post";

const modules = import.meta.glob("./posts/*.json", { eager: true }) as Record<string, { default: BlogPost }>;

/** Newest first. */
export const blogPosts: BlogPost[] = Object.values(modules)
  .map((mod) => mod.default)
  .sort((a, b) => b.date.localeCompare(a.date));

/** Every tag in use, most used first, then A–Z. */
export const allTags: string[] = (() => {
  const counts = new Map<string, number>();
  for (const post of blogPosts) for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts.keys()].sort((a, b) => counts.get(b)! - counts.get(a)! || a.localeCompare(b));
})();

/** Tags that actually narrow the list: a tag every post has doesn't filter anything. */
export const filterTags: string[] = allTags.filter((tag) => blogPosts.some((post) => !post.tags.includes(tag)));

/** Each post's link-preview card, drawn by scripts/og-images.ts (`npm run og`). */
export const postImage = (post: BlogPost) => `/og/blog-${post.id}.png`;

export const postLang = (post: BlogPost): PostLang => post.lang ?? "en";

/** The posts either side of this one: `newer` and `older`, when there are any. */
export function neighbours(id: string): { newer?: BlogPost; older?: BlogPost } {
  const i = blogPosts.findIndex((p) => p.id === id);
  if (i === -1) return {};
  return { newer: blogPosts[i - 1], older: blogPosts[i + 1] };
}
