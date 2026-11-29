import { stripBbcode } from "./bbcode";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/** "2026-06-14" -> "June 14, 2026". Parsed as UTC so the day doesn't shift by timezone. */
export function formatPostDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? isoDate : dateFormatter.format(date);
}

export function readingTime(content: string): string {
  const words = stripBbcode(content).split(" ").filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}
