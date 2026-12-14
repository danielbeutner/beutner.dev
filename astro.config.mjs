import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

const SITE_URL = 'https://beutner.dev';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  adapter: cloudflare({ imageService: 'passthrough' }),
  session: false,
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'night-owl',
    },
  },
});
