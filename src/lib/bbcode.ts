import type { BlogPost } from "../types/post";

const INLINE_TAGS = /\[\/?(?:b|i|u|s|url|color|size)(?:=[^\]]*)?\]/gi;

/** Plain text of a post: tags, spoilers and embeds removed. Inline tags vanish without leaving a gap. */
export function stripBbcode(content: string): string {
  return content
    .replace(/\[spoiler(?:=[^\]]*)?\][\s\S]*?\[\/spoiler\]/gi, " ")
    .replace(/\[(youtube|img)\][\s\S]*?\[\/\1\]/gi, " ")
    .replace(INLINE_TAGS, "")
    .replace(/\[[^\]]+\]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** The paragraphs only, for summaries: headings, quotes, lists and spoilers left out. */
function paragraphText(content: string): string {
  const paragraphs = [...content.matchAll(/\[p\]([\s\S]*?)\[\/p\]/gi)].map((m) => m[1]);
  return stripBbcode(paragraphs.length ? paragraphs.join(" ") : content);
}

/** Up to `length` characters, cut at the end of a sentence when one ends late enough, else at a word. */
export function excerpt(content: string, length = 160): string {
  const text = paragraphText(content);
  if (text.length <= length) return text;
  const cut = text.slice(0, length);
  const sentenceEnd = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  if (sentenceEnd > length * 0.5) return cut.slice(0, sentenceEnd + 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/** The post's own summary, or its opening lines. */
export function postSummary(post: BlogPost, length = 200): string {
  return post.summary?.trim() || excerpt(post.content, length);
}

/**
 * Tidies BBCode before saving: no indentation, no spaces just inside [p] tags, one blank line
 * between blocks. [code] blocks are left exactly as written.
 */
export function normalizeBbcode(content: string): string {
  const tidy = (part: string) =>
    part
      .split("\n")
      .map((line) => line.trim())
      .join("\n")
      .replace(/\[p\]\s+/g, "[p]")
      .replace(/\s+\[\/p\]/g, "[/p]")
      .replace(/\n{3,}/g, "\n\n");
  return content
    .replace(/\r\n/g, "\n")
    .split(/(\[code\][\s\S]*?\[\/code\])/i)
    .map((part, i) => (i % 2 === 1 ? part : tidy(part)))
    .join("")
    .trim();
}

/** The video id from a bare id or any youtube.com / youtu.be URL. */
export function youTubeId(raw: string): string | null {
  const s = raw.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}
