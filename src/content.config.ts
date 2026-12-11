import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    summary: z.string(),
    projectType: z.string(),
    status: z.enum(['concept', 'client']).default('concept'),
    featured: z.boolean().default(false),
    cover: z.string().optional(),
    year: z.string().optional()
  })
});
export const collections = { projects };
