import { RefObject } from "react";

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

export default function BbcodeToolbar({ textareaRef, value, onChange }: BbcodeToolbarProps) {
  function applyWrap({ before, after, placeholder }: WrapOptions) {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = value.slice(start, end) || placeholder;
    const next = value.slice(0, start) + before + selected + after + value.slice(end);

    onChange(next);

    requestAnimationFrame(() => {
      textarea.focus();
      const cursorStart = start + before.length;
      textarea.setSelectionRange(cursorStart, cursorStart + selected.length);
    });
  }

  function applyList() {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = value.slice(start, end) || "First item\nSecond item";
    const items = selected
      .split("\n")
      .map((line) => (line.trim().startsWith("*") ? line.trim() : `*${line}`))
      .join("\n");
    const next = `${value.slice(0, start)}[list]\n${items}\n[/list]${value.slice(end)}`;

    onChange(next);
    requestAnimationFrame(() => textarea.focus());
  }

  function applyUrl() {
    const url = window.prompt("Link URL", "https://");
    if (!url) return;
    applyWrap({ before: `[url=${url}]`, after: "[/url]", placeholder: "link text" });
  }

  function applyImage() {
    const url = window.prompt("Image URL", "https://");
    if (!url) return;
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const next = `${value.slice(0, start)}[img]${url}[/img]${value.slice(start)}`;
    onChange(next);
    requestAnimationFrame(() => textarea.focus());
  }

  function applyColor() {
    const color = window.prompt("Color (name or hex)", "#ff004d");
    if (!color) return;
    applyWrap({ before: `[color=${color}]`, after: "[/color]", placeholder: "colored text" });
  }

  const buttons: { label: string; title: string; action: () => void }[] = [
    { label: "P", title: "Paragraph", action: () => applyWrap({ before: "[p]", after: "[/p]", placeholder: "paragraph text" }) },
    { label: "B", title: "Bold", action: () => applyWrap({ before: "[b]", after: "[/b]", placeholder: "bold text" }) },
    { label: "I", title: "Italic", action: () => applyWrap({ before: "[i]", after: "[/i]", placeholder: "italic text" }) },
    { label: "U", title: "Underline", action: () => applyWrap({ before: "[u]", after: "[/u]", placeholder: "underlined text" }) },
    { label: "S", title: "Strikethrough", action: () => applyWrap({ before: "[s]", after: "[/s]", placeholder: "struck text" }) },
    { label: "Quote", title: "Quote", action: () => applyWrap({ before: "[quote]", after: "[/quote]", placeholder: "quoted text" }) },
    { label: "Code", title: "Code block", action: () => applyWrap({ before: "[code]", after: "[/code]", placeholder: "code" }) },
    { label: "List", title: "Bulleted list", action: applyList },
    { label: "Link", title: "Insert link", action: applyUrl },
    { label: "Image", title: "Insert image", action: applyImage },
    { label: "Color", title: "Colored text", action: applyColor },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-2">
      {buttons.map((btn) => (
        <button
          key={btn.label}
          type="button"
          title={btn.title}
          onClick={btn.action}
          className="px-3 py-1 text-sm rounded bg-gray-200 hover:bg-gray-300 text-black"
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
}
