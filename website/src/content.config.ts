import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  i18n: defineCollection({
    loader: i18nLoader(),
    schema: i18nSchema({
      extend: z.object({
        'site.features': z.string().optional(),
        'site.manual': z.string().optional(),
        'site.changelog': z.string().optional(),
        'site.links': z.string().optional(),
        'site.version': z.string().optional(),
        'site.latest': z.string().optional(),
      }),
    }),
  }),
};
