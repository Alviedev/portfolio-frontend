import substackPosts from "./substack.json";
import { blogPosts, postLang } from "./posts";
import { postSummary } from "../lib/bbcode";

export const SUBSTACK_URL = "https://alviedev.substack.com";
export const SUBSTACK_SUBSCRIBE = `${SUBSTACK_URL}/subscribe`;

/** One thing I wrote, wherever it lives: on Substack, or (for older posts) on this site. */
export interface WritingEntry {
  title: string;
  date: string;
  summary: string;
  /** A Substack URL, or a path on this site like /blog/kuuga-make-me-smile. */
  href: string;
  onSubstack: boolean;
  cover?: string;
  tags?: string[];
  lang?: "en" | "es";
  /** Reading time, for posts on this site. */
  content?: string;
}

const fromSubstack: WritingEntry[] = (substackPosts as { title: string; url: string; date: string; subtitle: string; cover?: string }[]).map(
  (p) => ({ title: p.title, date: p.date, summary: p.subtitle, href: p.url, onSubstack: true, cover: p.cover }),
);

const fromSite: WritingEntry[] = blogPosts.map((p) => ({
  title: p.title,
  date: p.date,
  summary: postSummary(p, 260),
  href: `/blog/${p.id}`,
  onSubstack: false,
  tags: p.tags,
  lang: postLang(p),
  content: p.content,
}));

/** Everything, newest first. */
export const writing: WritingEntry[] = [...fromSubstack, ...fromSite].sort((a, b) => b.date.localeCompare(a.date));
