import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import site from './src/config/site.json' with { type: 'json' };
import updated from './src/config/updated.json' with { type: 'json' };

// Every page is prerendered, so `dist/` runs on any static host (Cloudflare Pages, GitHub Pages).
// Vercel sets VERCEL=1 during its builds; only then is its adapter needed.
const onVercel = Boolean(process.env.VERCEL);

export default defineConfig({
  site: site.baseUrl,
  output: 'static',
  trailingSlash: 'always',
  // Keep the spaces between inline elements.
  compressHTML: true,
  adapter: onVercel ? vercel() : undefined,
  integrations: [
    mdx(),
    sitemap({
      namespaces: { news: false, xhtml: false, image: false, video: false },
      // Google trusts these dates only while they are true: change one when that page's content changes.
      serialize: (item) => ({ ...item, lastmod: updated[new URL(item.url).pathname] ?? updated.default }),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
