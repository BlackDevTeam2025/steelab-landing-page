import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { servicePages } from '../data/services';

// Every .astro page except 404 becomes a <url>. New pages are picked up on build.
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .filter((p) => !/\/404\.astro$/.test(p) && !p.includes('['))
  .map((p) => p.replace(/^\.\//, '/').replace(/\.astro$/, '').replace(/(^|\/)index$/, '$1'))
  .map((p) => (p === '/' || p.endsWith('/') ? p : `${p}/`))
  .concat(servicePages.map((s) => `/services/${s.slug}/`))
  .sort();

export const GET: APIRoute = () => {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url>\n    <loc>${new URL(p, site.url).href}</loc>\n  </url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
