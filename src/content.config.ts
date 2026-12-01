import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
    loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        role: z.string(),
        company: z.string(),
        type: z.string(),
        category: z.string().optional(),
        year: z.string().optional(),
        tags: z.string().array(),
        technologies: z.string().array(),
        image: z.string().optional(),
        slug: z.string().optional(),
        featuredProject: z.boolean().optional(),
        hidden: z.boolean().optional(),
        styledTitle: z.string().optional(),
        team: z.string().optional(),
        problem: z.string().optional(),
        outcome: z.string().optional(),
        impact: z.string().optional(),
        stack: z.string().optional(),
        mockupFile: z.string().optional(),
        liveUrl: z.string().optional(),
        label_problem: z.string().optional(),
        label_outcome: z.string().optional(),
        label_impact: z.string().optional(),
    }),
});

export const collections = { projects };