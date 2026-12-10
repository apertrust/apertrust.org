import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

// The changelog: one release's notes a file in src/content/changelog, named by its version
// (0.1.0.md, or the tag's release-0.1.0.md), copied from RELEASE_NOTES.md as it shipped.
const changelog = defineCollection({
  loader: glob({
    pattern: "*.md",
    base: "./src/content/changelog",
    // The file's name as it is: the default slug would drop the version's dots.
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
});

export const collections = { changelog };
