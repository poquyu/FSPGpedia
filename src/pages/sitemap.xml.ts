import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { EDITIONS, getTierSlugFromCode } from '../lib/constants';
import { getAllJemaatProfiles, getJemaatHref } from '../lib/jemaatStats';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const origin = (site ?? new URL('https://fspgpedia.web.id')).toString().replace(/\/$/, '');
  const eventEntries = await getCollection('events');
  const profiles = getAllJemaatProfiles();

  const entries: Array<{ loc: string; priority: string; changefreq: string }> = [
    { loc: `${origin}/`, priority: '1.0', changefreq: 'weekly' },
    { loc: `${origin}/peringkat`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${origin}/jemaat`, priority: '0.9', changefreq: 'weekly' },
  ];

  for (const ed of EDITIONS) {
    entries.push({
      loc: `${origin}/${ed.year}`,
      priority: '0.9',
      changefreq: ed.year === EDITIONS[0].year ? 'weekly' : 'monthly',
    });
  }

  const seenEventUrls = new Set<string>();
  const sortedEvents = [...eventEntries].sort(
    (a, b) =>
      b.data.edition - a.data.edition ||
      a.data.category.localeCompare(b.data.category) ||
      a.data.seri.localeCompare(b.data.seri)
  );

  for (const ev of sortedEvents) {
    const seriSlug = getTierSlugFromCode(ev.data.seri);
    const url = `${origin}/${ev.data.edition}/${ev.data.category}/${seriSlug}`;
    if (seenEventUrls.has(url)) continue;
    seenEventUrls.add(url);
    entries.push({
      loc: url,
      priority: '0.8',
      changefreq: ev.data.edition === EDITIONS[0].year ? 'weekly' : 'monthly',
    });
  }

  for (const profile of profiles) {
    const href = getJemaatHref(profile.id);
    entries.push({
      loc: `${origin}${href}`,
      priority: '0.7',
      changefreq: 'monthly',
    });
  }

  const buildDate = new Date().toISOString().slice(0, 10);
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      (item) =>
        `  <url><loc>${escapeXml(item.loc)}</loc><lastmod>${buildDate}</lastmod><changefreq>${item.changefreq}</changefreq><priority>${item.priority}</priority></url>`
    ),
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
