import { getCollection, type CollectionEntry } from "astro:content";
import { downloads, type Downloads } from "./downloads";

export type Release = { version: string; entry: CollectionEntry<"changelog"> };

/** A file's version, its name without the tag's `release-`: 0.1.0, 0.2.0a, 0.2.0b. */
const version = (id: string) => id.replace(/^release-/, "");

/** X.Y.Z, then a stage: an alpha (a) before its beta (b) before the release. */
const key = (v: string) => {
  const [, x = "0", y = "0", z = "0", stage = ""] = v.match(/^(\d+)\.(\d+)\.(\d+)([ab]?)/) ?? [];
  return [Number(x), Number(y), Number(z), { a: 0, b: 1, "": 2 }[stage] ?? 2];
};
const newer = (a: string, b: string) => {
  const [p, q] = [key(a), key(b)];
  const i = p.findIndex((n, j) => n !== q[j]);
  return i < 0 ? 0 : q[i] - p[i];
};

/** Every release's notes, the newest first. */
export async function releases(): Promise<Release[]> {
  const entries = await getCollection("changelog");
  return entries
    .map((entry) => ({ version: version(entry.id), entry }))
    .sort((a, b) => newer(a.version, b.version));
}

/** The newest release, for the home page's link: a sample note (`sample: true` in its front
 * matter, there only to show the changelog's layout) never counts. */
export async function latest(): Promise<Release | undefined> {
  return (await releases()).find((r) => !r.entry.data.sample);
}

/** A release's files, where its notes give its build number. */
export const filesOf = (r: Release): Downloads | undefined =>
  r.entry.data.build ? downloads(r.version, r.entry.data.build) : undefined;
