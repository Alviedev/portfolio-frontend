import { render } from "@bbob/react";
import presetReact from "@bbob/preset-react";
import type { ReactNode } from "react";
import YouTubeEmbed from "./YouTubeEmbed";
import { youTubeId } from "../lib/bbcode";

/*
 * Post BBCode, on top of bbob's defaults ([b] [i] [u] [s] [url] [img] [quote] [code] [list] [color]):
 *   [p]…[/p]                 paragraph
 *   [h2]…[/h2] [h3]…[/h3]    section headings
 *   [hr]                     a divider between sections
 *   [spoiler=Title]…[/spoiler] hidden until clicked; the title is optional
 *   [youtube]ID or URL[/youtube] a video that loads only when played
 */

const text = (content: unknown): string =>
  Array.isArray(content) ? content.map((c) => (typeof c === "string" ? c : "")).join("").trim() : "";

// bbob builds React elements with node.tag as the type, so a tag can be a component.
const component = (c: unknown) => c as string;

function Spoiler({ title, children }: { title?: string; children?: ReactNode }) {
  return (
    <details className="spoiler">
      <summary>
        <span className="spoiler-label">Spoiler</span>
        {title && <span className="spoiler-title">{title}</span>}
      </summary>
      <div className="spoiler-body">{children}</div>
    </details>
  );
}

const preset = presetReact.extend((tags) => ({
  ...tags,
  // Links in posts point off-site, so open them in a new tab.
  url: (...args) => {
    const node = tags.url(...args);
    return { ...node, attrs: { ...node.attrs, target: "_blank", rel: "noopener noreferrer" } };
  },
  hr: () => ({ tag: "hr", attrs: {}, content: null }),
  spoiler: (node) => ({
    tag: component(Spoiler),
    attrs: { title: Object.values(node.attrs ?? {})[0] as string | undefined },
    content: node.content,
  }),
  youtube: (node) => {
    const id = youTubeId(text(node.content));
    return id
      ? { tag: component(YouTubeEmbed), attrs: { id }, content: null }
      : { tag: "p", attrs: {}, content: node.content };
  },
}));

interface BbcodePreviewProps {
  content: string;
  className?: string;
}

export default function BbcodePreview({ content, className }: BbcodePreviewProps) {
  return <div className={className}>{render(content, preset())}</div>;
}
