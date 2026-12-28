import { getCollection, type CollectionEntry } from "astro:content";

export type WritingEntry = CollectionEntry<"writing">;

export async function getWriting(): Promise<WritingEntry[]> {
  const entries = await getCollection("writing");
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
