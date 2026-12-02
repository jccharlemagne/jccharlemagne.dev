// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://jccharlemagne.dev',
  i18n: {
    locales: ['fr'],
    defaultLocale: 'fr',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    mdx(),
    // Le CV est une version imprimable de la page about : pas dans le sitemap.
    sitemap({ filter: (page) => !page.endsWith('/cv/') }),
  ],
});
