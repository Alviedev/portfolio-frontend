import { render } from "@bbob/react";
import presetReact from "@bbob/preset-react";

// Links in posts point off-site, so open them in a new tab.
const preset = presetReact.extend((tags) => ({
  ...tags,
  url: (...args) => {
    const node = tags.url(...args);
    return {
      ...node,
      attrs: { ...node.attrs, target: "_blank", rel: "noopener noreferrer" },
    };
  },
}));

interface BbcodePreviewProps {
  content: string;
  className?: string;
}

export default function BbcodePreview({ content, className }: BbcodePreviewProps) {
  return <div className={className}>{render(content, preset())}</div>;
}
