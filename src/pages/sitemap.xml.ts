import type { APIRoute } from 'astro';
import { AIRPORTS } from '../data/airports';
import { ARTICLES } from '../data/articles';
import { BEGINNER_GUIDES } from '../data/beginnerGuides';
import { RECOMMEND_TOPICS } from '../data/recommendPages';
import { SITE_CONFIG } from '../data/site';

export const GET: APIRoute = () => {
  const base = SITE_CONFIG.url;
  const staticPaths = [
    '/',
    '/airports/',
    '/compare/',
    '/tools/selector/',
    '/tools/calculator/',
    '/reviews/',
    '/guides/subscription/',
    '/guides/buying/',
    '/updates/',
    '/methodology/',
    '/about/',
    '/contact/',
    '/disclosure/',
    '/privacy/',
  ];

  const urls = [
    ...staticPaths.map((p) => ({ loc: `${base}${p}`, lastmod: SITE_CONFIG.lastUpdated })),
    ...RECOMMEND_TOPICS.map((t) => ({ loc: `${base}/recommend/${t.slug}/`, lastmod: SITE_CONFIG.lastUpdated })),
    ...BEGINNER_GUIDES.map((g) => ({ loc: `${base}/beginner/${g.slug}/`, lastmod: g.updatedAt })),
    ...AIRPORTS.map((b) => ({ loc: `${base}/airports/${b.slug}/`, lastmod: b.verifiedDate })),
    ...ARTICLES.map((a) => ({ loc: `${base}/articles/${a.slug}/`, lastmod: a.updatedAt })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
