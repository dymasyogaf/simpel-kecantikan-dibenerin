import type { APIRoute } from 'astro';
import { CLINIC_CONFIG } from '../data/clinicConfig';

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];
  const loc = new URL('/', CLINIC_CONFIG.siteUrl).href;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
