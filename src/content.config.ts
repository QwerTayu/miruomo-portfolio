import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const works = defineCollection({
  loader: glob({
    pattern: ["*/index.md", "*/index.en.md"],
    base: "./src/content/works",
    // "tercet-cam/index.md"    -> "tercet-cam"
    // "tercet-cam/index.en.md" -> "tercet-cam/en"
    generateId: ({ entry }) => {
      const match = entry.match(/^(.+)\/index(\.en)?\.md$/);
      if (!match) return entry;
      const [, folder, enSuffix] = match;
      return enSuffix ? `${folder}/en` : folder;
    },
  }),
  // index.md (ja) is canonical: it must set every field below.
  // index.en.md (en) needs title/description + the markdown body, plus
  // role/impact/impactNote on the three featured works (each falls back to
  // ja when left out). The rest is always read from the ja entry, so they're
  // optional here purely to let the same schema validate both files.
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      tags: z.array(z.string()).optional(),
      github: z.string().url().nullable().optional(),
      live: z.string().url().nullable().optional(),
      period: z.string().optional(),
      order: z.number().optional(),
      cover: image().optional(),
      status: z.enum(["hidden", "editing", "wip", "published"]).default("published"),
      // Shown only on the three featured works. Language-specific, so set
      // them in both index.md and index.en.md (en falls back to ja).
      role: z.string().optional(),
      impact: z.string().optional(),
      impactNote: z.string().optional(),
    }),
});

export const collections = { works };
