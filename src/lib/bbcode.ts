export function stripBbcode(content: string): string {
  return content
    .replace(/\[[^\]]+\]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function excerpt(content: string, length = 160): string {
  const text = stripBbcode(content);
  return text.length > length ? `${text.slice(0, length).trim()}...` : text;
}
