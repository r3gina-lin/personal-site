export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatCatalogDate(date: Date): string {
  return formatIsoDate(date).replaceAll("-", ".");
}

export function yearOf(date: Date): number {
  return date.getUTCFullYear();
}
