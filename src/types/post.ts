export type PostLang = "en" | "es";

export interface BlogPost {
  /** URL slug: /blog/<id>. Also the file name in src/data/posts/ and the preview card name. */
  id: string;
  title: string;
  /** YYYY-MM-DD. */
  date: string;
  /** Topics, e.g. ["Kamen Rider", "Tokusatsu"]. Shown on the post and used to filter the list. */
  tags: string[];
  /** Language the post is written in. Defaults to English. */
  lang?: PostLang;
  /** One or two sentences for the blog list and link previews. Defaults to the opening lines. */
  summary?: string;
  /** BBCode. */
  content: string;
}
