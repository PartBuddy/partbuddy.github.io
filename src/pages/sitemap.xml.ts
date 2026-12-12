// Every indexable page; new landing pages join by themselves.
import type { APIRoute } from 'astro';
import { SITE_URL } from '../config';
import { landings } from '../data/landing';

const en = ['/', '/changelog.html', '/press.html', ...landings.map((l) => `/${l.slug}.html`), '/privacy.html', '/imprint.html'];
const de = ['/de.html', '/de/changelog.html', '/de/presse.html', ...landings.map((l) => `/de/${l.slug}.html`), '/de/datenschutz.html', '/de/impressum.html'];
const paths = [...en, ...de];

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
