import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

/** Every post, the newest first. */
export async function posts(): Promise<Post[]> {
  const entries = await getCollection("blog");
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** A post's date as the site writes it: 13 December 2026. */
export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
