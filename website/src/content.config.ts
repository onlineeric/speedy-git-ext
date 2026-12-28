import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { releasesLoader } from './releases';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  releases: defineCollection({ loader: releasesLoader() }),
  i18n: defineCollection({
    loader: i18nLoader(),
    schema: i18nSchema({
      extend: z.object({
        'site.features': z.string().optional(),
        'site.manual': z.string().optional(),
        'site.changelog': z.string().optional(),
        'site.support': z.string().optional(),
        'site.privacy': z.string().optional(),
        'site.license': z.string().optional(),
        'site.openSource': z.string().optional(),
        'site.translationNote': z.string().optional(),
        'site.translationReport': z.string().optional(),
        'site.footer': z.string().optional(),
        'site.links': z.string().optional(),
        'site.version': z.string().optional(),
        'site.latest': z.string().optional(),
      }),
    }),
  }),
};
