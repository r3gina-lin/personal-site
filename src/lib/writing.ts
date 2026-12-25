import { getCollection, type CollectionEntry } from "astro:content";
import { yearOf } from "./dates";

export type WritingEntry = CollectionEntry<"writing">;

export async function getWriting(): Promise<WritingEntry[]> {
  const entries = await getCollection("writing");
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function groupByYear(entries: WritingEntry[]): Array<{ year: number; entries: WritingEntry[] }> {
  const groups = new Map<number, WritingEntry[]>();
  for (const entry of entries) {
    const year = yearOf(entry.data.date);
    const list = groups.get(year) ?? [];
    list.push(entry);
    groups.set(year, list);
  }
  return [...groups.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([year, grouped]) => ({ year, entries: grouped }));
}
