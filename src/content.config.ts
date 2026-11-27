import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Files starting with an underscore (like _template.mdx) are ignored.
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/[^_]*.mdx', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(220),
    role: z.string(),
    // Keep these general: "B2B SaaS", "Healthcare", "2024 · 6 months".
    industry: z.string(),
    timeframe: z.string(),
    tags: z.array(z.string()).default([]),
    order: z.number().default(100),
    // Shows a "Sample" label. Set to false (or remove) on your real case studies.
    sample: z.boolean().default(false),
    // You must set this to true after running the Public Test in
    // portfolio-safety-charter.md. Unconfirmed case studies are never published.
    publicTestConfirmed: z.boolean().default(false),
  }),
});

export const collections = { 'case-studies': caseStudies };
