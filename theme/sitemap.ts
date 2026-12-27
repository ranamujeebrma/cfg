import { groups, tools, toolUrl } from 'src/tools';
import { getPosts, postsPerPage } from 'theme/blog';
import { localeInfo, locales } from 'theme/i18n/locales';
import { getLocalizedUrl, getTranslations } from 'theme/i18n/utils';

export interface SitemapSection {
  title: string;
  links: { href: string; label: string; lang?: string }[];
}

const names: Record<string, string> = { '/': 'Home', '/blog/': 'Blog' };

/** The tools by group, under the short names used in menus. */
export const toolGroups = groups.map(({ id, tools: list }) => ({
  id,
  links: list.map(({ path, h1, menu, short }) => ({ href: toolUrl(path), label: menu ?? h1, short })),
}));
export const toolLinks = tools.map(({ path, h1 }) => ({ href: toolUrl(path), label: h1 }));
const toolPaths = new Set(toolLinks.map(({ href }) => href));

// Find the static pages from the files themselves; skip dynamic routes, the 404 page and the tools, which have their own list.
export const staticPages = Object.keys(import.meta.glob('/src/pages/**/*.astro'))
  .filter((file) => !file.includes('[') && !file.endsWith('/404.astro'))
  .map((file) => file.replace('/src/pages', '').replace(/(index)?\.astro$/, ''))
  .map((path) => (path.endsWith('/') ? path : `${path}/`))
  .filter((path) => !toolPaths.has(path))
  .sort()
  .map((href) => ({
    href,
    label:
      names[href] ??
      href
        .replaceAll('/', ' ')
        .replaceAll('-', ' ')
        .trim()
        .replace(/\b\w/g, (letter) => letter.toUpperCase()),
  }));

export const getPostLinks = async () =>
  (await getPosts()).map((post) => ({ href: `/blog/${post.id}/`, label: post.data.title }));

/** Every address on the site in named groups, for the sitemap page. */
export async function getSitemap(): Promise<SitemapSection[]> {
  const posts = await getPostLinks();
  const pageCount = Math.max(1, Math.ceil(posts.length / postsPerPage));
  return [
    { title: 'Pages', links: staticPages },
    ...groups.map(({ id, tools: list }) => ({
      title: { style: 'Cursive styles', card: 'Card generators', social: 'Cursive for social media', game: 'Cursive for games' }[id],
      links: list.map(({ path, h1 }) => ({ href: toolUrl(path), label: h1 })),
    })),
    {
      title: 'Languages',
      links: locales.map((locale) => ({
        href: getLocalizedUrl('/', locale),
        label: `${localeInfo[locale].name}: ${getTranslations(locale).site.title}`,
        lang: locale,
      })),
    },
    { title: 'Blog posts', links: posts },
    {
      title: 'Blog pages',
      links: Array.from({ length: pageCount }, (_, index) => ({
        href: index === 0 ? '/blog/' : `/blog/${index + 1}/`,
        label: `Blog, page ${index + 1}`,
      })),
    },
    {
      title: 'For search engines and AI tools',
      links: [
        { href: '/sitemap-index.xml', label: 'XML sitemap' },
        { href: '/llms.txt', label: 'llms.txt' },
        { href: '/robots.txt', label: 'robots.txt' },
      ],
    },
  ].filter(({ links }) => links.length > 0);
}
