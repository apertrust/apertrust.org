import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// The changelog: one release's notes a file in src/content/changelog, named by its version
// (0.1.0.md, or the tag's release-0.1.0.md), copied from RELEASE_NOTES.md as it shipped.
const changelog = defineCollection({
  loader: glob({
    pattern: "*.md",
    base: "./src/content/changelog",
    // The file's name as it is: the default slug would drop the version's dots.
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    /** A note there only to show the changelog's layout: never the latest release. */
    sample: z.boolean().default(false),
    /** The release's build number, the count of commits in its files' names (0.1.0+615 is
     * 615): with it, the notes and the download page link each file (src/downloads.ts). */
    build: z.number().int().positive().optional(),
  }),
});

// The blog: one post a file in src/content/blog, its name the post's address
// (introducing-apertrust.md at /blog/introducing-apertrust/).
const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    /** One sentence, for the list of posts, search results and link previews. */
    description: z.string(),
    date: z.coerce.date(),
    author: z.string().optional(),
    /** Text still to be written: the post shows a note saying so. */
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { changelog, blog };
