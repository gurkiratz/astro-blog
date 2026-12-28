import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { cloudinaryAlbums } from "./lib/cloudinary";

// An optional string that tolerates a blank frontmatter key. In YAML an empty
// `description:` line parses as null, which a plain z.string().optional() would
// reject (typeof null === "object"). We coerce null → undefined so blank keys
// behave as "absent" and downstream `= default` fallbacks still fire.
const optionalString = z
  .string()
  .nullish()
  .transform((v) => v ?? undefined);

// The /writing collection. Drop a .md file in src/content/writing/ and it
// shows up automatically. Frontmatter is type-checked against this schema.
const writing = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    description: optionalString,
    draft: z.boolean().default(false),
  }),
});
// The /misc collection: one-off pages that aren't blog posts. Drop an .mdx file
// in src/misc/ and it is published at /<filename> and listed on /misc. It lives
// outside src/content because sync-content.sh mirrors that folder from the
// Obsidian vault and would delete it.
const misc = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/misc" }),
  schema: z.object({
    title: z.string(),
    description: optionalString,
    /** Typeface for the whole page; see src/layouts/Misc.astro. */
    font: z.enum(["sans", "serif", "mono", "terminal"]).default("sans"),
    draft: z.boolean().default(false),
  }),
});

// The /photos album
const albums = defineCollection({ loader: cloudinaryAlbums() });

export const collections = { writing, misc, albums };
