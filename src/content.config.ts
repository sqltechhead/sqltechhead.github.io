import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Posts live in src/content/posts/<Topic>/YYYY-MM-DD-Slug.md (the old Jekyll layout).
// The id is the filename without the date, with its case kept, so URLs stay
// exactly as they were: /posts/ProjectionsInClickhouse/
const posts = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/posts',
    generateId: ({ entry }) =>
      entry.split('/').pop()!.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, ''),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    description: z.string().optional(),
    // Position within a series, for posts that share a publish date
    part: z.number().int().optional(),
    math: z.boolean().optional(),
  }),
});

export const collections = { posts };
