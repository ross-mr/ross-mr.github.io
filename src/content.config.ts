import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

const link = z.object({ label: z.string(), url: z.string().url().optional() });
const content = (name: string) => glob({ base: `./src/content/${name}`, pattern: '*.md' });

export const collections = {
  profile: defineCollection({
    loader: content('profile'),
    schema: z.object({
      name: z.string(), role: z.string(), city: z.string(),
      affiliation: z.string(), affiliationUrl: z.string().url(),
      lab: z.object({ name: z.string(), url: z.string().url() }).optional(),
      project: z.object({ name: z.string(), role: z.string(), url: z.string().url() }).optional(),
      tagline: z.string(), introduction: z.string(), question: z.string(),
      portrait: z.string().optional(), email: z.string().email(),
      portraitVariants: z.array(z.object({ src: z.string(), width: z.number().int().positive() })).optional(),
      paperOfTheMonth: z.object({
        arxiv: z.string().regex(/^\d{4}\.\d{4,5}(v\d+)?$/),
        month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
      }).optional(),
      spotifyPlaylist: z.string().url().refine((value) => {
        if (!URL.canParse(value)) return false;
        const url = new URL(value);
        return url.origin === 'https://open.spotify.com' &&
          /^\/(?:intl-[a-zA-Z-]+\/)?playlist\/[A-Za-z0-9]{22}\/?$/.test(url.pathname);
      }, 'Use a Spotify playlist share URL').optional(),
      contactEndpoint: z.string().url().refine((value) => value.startsWith('https://')).optional(),
      cv: z.string().optional(), profiles: z.array(link), alphaxiv: z.string().url().optional(),
      interests: z.array(z.object({ title: z.string(), summary: z.string() })),
      journey: z.array(z.object({
        title: z.string(), period: z.string(), summary: z.string(),
        link: z.object({ label: z.string(), href: z.string() }).optional(),
      })),
    }),
  }),
  research: defineCollection({
    loader: content('research'),
    schema: z.object({
      title: z.string(), topic: z.string(), summary: z.string(), order: z.number(),
      artwork: z.enum(['memory', 'graph']), status: z.string(),
      publication: reference('publications').optional(),
      walkthrough: z.enum(['robot-memory']).optional(),
      supervisors: z.array(link).default([]),
      featured: z.boolean().default(false), draft: z.boolean().default(true),
      links: z.array(link).default([]),
    }),
  }),
  publications: defineCollection({
    loader: content('publications'),
    schema: z.object({
      title: z.string(), authors: z.array(z.string()), venue: z.string(), year: z.number(),
      status: z.enum(['Published', 'Preprint', 'Status unverified']),
      summary: z.string().optional(), walkthrough: z.enum(['maver-kg']).optional(),
      bibtex: z.string().optional(),
      figures: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string() })).default([]),
      links: z.array(link).default([]), draft: z.boolean().default(true),
    }),
  }),
  favorites: defineCollection({
    loader: content('favorites'),
    schema: z.object({
      title: z.string(), authors: z.string(), year: z.number(), topic: z.string(),
      arxiv: z.string().regex(/^\d{4}\.\d{4,5}(v\d+)?$/),
      status: z.enum(['Favorite', 'Suggested']), draft: z.boolean().default(false),
    }),
  }),
};
