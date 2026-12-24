import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    // The plainly-stated position this note takes — shown as a standfirst.
    standfirst: z.string(),
    date: z.coerce.date(),
    // Short topic label shown in the eyebrow, e.g. "Tooling", "Stakeholders".
    topic: z.string(),
    // Optional: the LinkedIn article this grew out of.
    source: z.string().url().optional(),
    // Pulls the note into the featured card on the home page. At most one
    // should set this; the home page falls back to the newest note.
    featured: z.boolean().default(false),
    // Optional hand-made social preview (1200x627, in public/). Without it the
    // build generates one from the title and topic.
    image: z.string().startsWith('/').optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };
