import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    // Optional cover image shown above the article. Path is relative to the post file,
    // e.g. `cover: ../../assets/blog/my-post.jpg`. Astro checks it exists and optimizes it.
    cover: image().optional(),
    // Alt text for the cover; describe the image for screen readers.
    coverAlt: z.string().default(''),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    // Set when the post was first published elsewhere (e.g. Medium). It becomes the
    // page's canonical URL, so search engines credit the original and don't flag a duplicate.
    canonicalUrl: z.url().optional(),
    // Drafts show up in `npm run dev` but are left out of the production build.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
