import { stripBbcode } from "./bbcode";

const formatters = new Map<string, Intl.DateTimeFormat>();

/** "2026-06-14" -> "June 14, 2026" / "14 de junio de 2026". Parsed as UTC so the day doesn't shift. */
export function formatPostDate(isoDate: string, locale = "en-US"): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;
  let fmt = formatters.get(locale);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
    formatters.set(locale, fmt);
  }
  return fmt.format(date);
}

/** Estimated reading time in minutes, at ~220 words a minute. */
export function readingMinutes(content: string): number {
  const words = stripBbcode(content).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
