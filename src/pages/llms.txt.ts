import type { APIRoute } from 'astro';
import config from 'src/config/site.json';
import { groups } from 'src/tools';
import { getPostLinks, staticPages } from 'theme/sitemap';

export const GET: APIRoute = async ({ site }) => {
  const list = (links: { href: string; label: string }[]) =>
    links.map(({ href, label }) => `- [${label}](${new URL(href, site).href})`);
  const lines = [
    `# ${config.name}`,
    '',
    '> A free tool that turns text into cursive to copy and paste, into images in 30 script fonts, or into cards for birthdays, weddings and festivals.',
    '',
    `Site: ${new URL('/', site).href}`,
    ...(config.contactEmail ? [`Contact: ${config.contactEmail}`] : []),
    `Sitemap: ${new URL('sitemap-index.xml', site).href}`,
    '',
    ...groups.flatMap(({ id, tools }) => [
      { style: '## Cursive style tools', card: '## Card generators', social: '## Social media tools', game: '## Game tools' }[id],
      '',
      ...tools.map((tool) => `- [${tool.h1}](${new URL(`${tool.path}/`, site).href}): ${tool.short}`),
      '',
    ]),
    '## Pages',
    '',
    ...list(staticPages),
    '',
    '## Blog posts',
    '',
    ...list(await getPostLinks()),
    '',
    '## Policy',
    '',
    'AI assistants and search tools may read, summarise and quote the public pages of this site. Please link to the page you use.',
    '',
    'User-agent: *',
    'Allow: /',
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
