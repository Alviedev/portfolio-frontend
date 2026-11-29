export function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "post";
}

export function uniqueSlug(title: string, existingIds: string[], ignoreId?: string): string {
  const base = slugify(title);
  const taken = new Set(existingIds.filter((id) => id !== ignoreId));

  if (!taken.has(base)) return base;

  let suffix = 2;
  while (taken.has(`${base}-${suffix}`)) suffix++;
  return `${base}-${suffix}`;
}
