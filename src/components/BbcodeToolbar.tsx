import type { RefObject } from "react";
import { youTubeId } from "../lib/bbcode";

interface BbcodeToolbarProps {
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  value: string;
  onChange: (next: string) => void;
}

interface WrapOptions {
  before: string;
  after: string;
  placeholder: string;
}

/** Buttons that insert post BBCode at the cursor, or around the selected text. Dev-only editor. */
export default function BbcodeToolbar({ textareaRef, value, onChange }: BbcodeToolbarProps) {
  function applyWrap({ before, after, placeholder }: WrapOptions) {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = value.slice(start, end) || placeholder;
    onChange(value.slice(0, start) + before + selected + after + value.slice(end));

    requestAnimationFrame(() => {
      textarea.focus();
      const cursorStart = start + before.length;
      textarea.setSelectionRange(cursorStart, cursorStart + selected.length);
    });
  }

  /** Inserts a block on its own lines at the cursor. */
  function insertBlock(block: string) {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const at = textarea.selectionEnd;
    const insert = `\n\n${block}\n\n`;
    onChange((value.slice(0, at) + insert + value.slice(at)).replace(/\n{3,}/g, "\n\n"));
    requestAnimationFrame(() => textarea.focus());
  }

  /** Each line of the selection becomes its own paragraph. */
  function applyParagraphs() {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    if (start === end) return applyWrap({ before: "[p]", after: "[/p]", placeholder: "paragraph text" });
    const paragraphs = value
      .slice(start, end)
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => `[p]${line}[/p]`)
      .join("\n\n");
    onChange(value.slice(0, start) + paragraphs + value.slice(end));
    requestAnimationFrame(() => textarea.focus());
  }

  function applyList() {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = value.slice(start, end) || "First item\nSecond item";
    const items = selected
      .split("\n")
      .map((line) => (line.trim().startsWith("[*]") ? line.trim() : `[*]${line.trim()}`))
      .join("\n");
    onChange(`${value.slice(0, start)}[list]\n${items}\n[/list]${value.slice(end)}`);
    requestAnimationFrame(() => textarea.focus());
  }

  function applyUrl() {
    const url = window.prompt("Link URL", "https://");
    if (!url) return;
    applyWrap({ before: `[url=${url}]`, after: "[/url]", placeholder: "link text" });
  }

  function applyImage() {
    const url = window.prompt("Image URL", "https://");
    if (url) insertBlock(`[img]${url}[/img]`);
  }

  function applyYouTube() {
    const raw = window.prompt("YouTube link or video id", "https://youtu.be/");
    if (!raw) return;
    const id = youTubeId(raw);
    if (!id) return window.alert("That doesn't look like a YouTube link.");
    insertBlock(`[youtube]${id}[/youtube]`);
  }

  function applySpoiler() {
    const title = window.prompt("Spoiler title (optional), e.g. “The ending”", "");
    if (title === null) return;
    applyWrap({ before: title ? `[spoiler=${title}]` : "[spoiler]", after: "[/spoiler]", placeholder: "[p]hidden text[/p]" });
  }

  const groups: { label: string; title: string; action: () => void }[][] = [
    [
      { label: "¶", title: "Paragraph (select several lines to make one paragraph each)", action: applyParagraphs },
      { label: "H2", title: "Section heading", action: () => applyWrap({ before: "[h2]", after: "[/h2]", placeholder: "Heading" }) },
      { label: "H3", title: "Smaller heading", action: () => applyWrap({ before: "[h3]", after: "[/h3]", placeholder: "Heading" }) },
      { label: "—", title: "Divider between sections", action: () => insertBlock("[hr]") },
    ],
    [
      { label: "B", title: "Bold", action: () => applyWrap({ before: "[b]", after: "[/b]", placeholder: "bold text" }) },
      { label: "I", title: "Italic", action: () => applyWrap({ before: "[i]", after: "[/i]", placeholder: "italic text" }) },
      { label: "S", title: "Strikethrough", action: () => applyWrap({ before: "[s]", after: "[/s]", placeholder: "struck text" }) },
      { label: "Link", title: "Link", action: applyUrl },
    ],
    [
      { label: "Quote", title: "Quote", action: () => applyWrap({ before: "[quote]", after: "[/quote]", placeholder: "quoted text" }) },
      { label: "List", title: "Bulleted list", action: applyList },
      { label: "Spoiler", title: "Spoiler: hidden until the reader opens it", action: applySpoiler },
      { label: "Image", title: "Image", action: applyImage },
      { label: "YouTube", title: "YouTube video (loads only when played)", action: applyYouTube },
    ],
  ];

  return (
    <div className="mb-2 flex flex-wrap gap-3" role="toolbar" aria-label="Formatting">
      {groups.map((group, i) => (
        <div key={i} className="flex flex-wrap gap-1.5">
          {group.map((btn) => (
            <button
              key={btn.label}
              type="button"
              title={btn.title}
              onClick={btn.action}
              className="rounded-lg border-2 border-line bg-paper px-2.5 py-1 text-sm font-bold hover:bg-sand"
            >
              {btn.label}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
