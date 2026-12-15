export function formatLabel(value: string): string {
  return value
    .split("-")
    .map((word) => word === "ai" ? "AI" : word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function formatDate(value: string): string {
  return new Date(value + "T00:00:00Z").toLocaleDateString("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function formatMonthYear(value: string): string {
  return new Date(value + "T00:00:00Z").toLocaleDateString("en", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}

export function filterByAnyCategory<T extends { categories: string[] }>(
  entries: T[],
  selectedCategories: string[],
): T[] {
  if (selectedCategories.length === 0) return entries;
  return entries.filter((entry) =>
    selectedCategories.some((category) => entry.categories.includes(category)),
  );
}
