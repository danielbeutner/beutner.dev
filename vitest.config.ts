/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

// getViteConfig lets Vitest compile .astro files. Skip astro.config.mjs:
// the Cloudflare adapter's Vite plugin does not run under Vitest.
export default getViteConfig({}, { configFile: false });
