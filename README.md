# Cursive Font Generator theme

Astro 7, Tailwind CSS 4 and MDX. Every page is prerendered to `dist/`.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install the packages (Node 22.23.4 or newer) |
| `npm run dev` | Run the site at http://localhost:4321 |
| `npm run check` | Check types and content |
| `npm run build` | Build to `dist/` |
| `npm run preview` | Serve the build |

## Where things are

- `src/config/`: site address, contact email, social links, verification codes and navigation
- `src/i18n/`: translations in three files per language (`ui`, `faq`, `common`); missing keys fall back to English
- `src/blog/`: posts as `.md` or `.mdx`
- `src/tools/`: the wording, visuals, questions and settings of the home page and each tool page
- `src/pages/`: thin route files
- `theme/`: layouts, components, language helpers, styles and the font tool's scripts
- `theme/generators/`: the generator on each tool page
- `theme/visuals/`: the interactive visuals; `src/tools/` chooses one per section

To add a tool: copy a file in `src/tools/`, add it to `src/tools/index.ts`, and add a page that renders `theme/layouts/ToolPage.astro`.

## Hosting

- **Cloudflare Workers:** build command `npm run build`, deploy command `npx wrangler deploy`. Settings are in `wrangler.jsonc`.
- **Vercel:** no settings needed. The Vercel adapter switches on by itself during Vercel builds.

The contact page says messages are not open yet until there is an address or a form key. Put the address in `contactEmail` in `src/config/site.json`. Set `PUBLIC_WEB3FORMS_KEY` in the host's build settings to turn on the contact form. See `.env.example`.
