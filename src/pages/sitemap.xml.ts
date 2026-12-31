import type { APIRoute } from 'astro';
import { ROUTES, type PageKey } from '../data/routes';

const PAGE_KEYS: PageKey[] = ['home', 'sulfur', 'chemicals', 'services', 'capabilities', 'contact'];

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? 'https://pttc.com.vn').replace(/\/$/, '');

  const urlBlocks = PAGE_KEYS.flatMap((key) => {
    const viUrl = `${origin}${ROUTES[key].vi.path}`;
    const enUrl = `${origin}${ROUTES[key].en.path}`;
    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="vi" href="${viUrl}" />`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${viUrl}" />`,
    ].join('\n');

    return [viUrl, enUrl].map(
      (loc) => `  <url>\n    <loc>${loc}</loc>\n${alternates}\n  </url>`
    );
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urlBlocks,
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
