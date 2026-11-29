import { render } from "@bbob/react";
import presetReact from "@bbob/preset-react";

interface BbcodePreviewProps {
  content: string;
  className?: string;
}

export default function BbcodePreview({ content, className }: BbcodePreviewProps) {
  return <div className={className}>{render(content, presetReact())}</div>;
}
