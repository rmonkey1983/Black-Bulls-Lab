/* eslint-disable @typescript-eslint/no-require-imports -- file CommonJS caricato da next-sitemap */
/**
 * Sitemap XML generata dopo ogni build (postbuild) in public/sitemap.xml.
 *
 * - lastmod è una data reale: per gli articoli la data del frontmatter, per le
 *   altre pagine la data dell'ultimo commit che ha toccato i loro file sorgente.
 *   Se non è ricavabile (es. file non ancora committato) viene omesso: meglio
 *   nessuna data che l'ora della build.
 * - images elenca le foto reali mostrate nella pagina (image sitemap di Google).
 */
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const matter = require('gray-matter');

const SITE_URL = 'https://blackbullslab.it';
const BLOG_DIR = path.join(__dirname, 'content/blog');

/** Data ISO dell'ultimo commit che ha modificato uno dei percorsi indicati. */
function gitLastModified(paths) {
  const existing = paths.filter((p) => fs.existsSync(path.join(__dirname, p)));
  if (existing.length === 0) return undefined;
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...existing], {
      cwd: __dirname,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out || undefined;
  } catch {
    return undefined;
  }
}

/** Data dell'articolo dal frontmatter (dateModified se presente, altrimenti date). */
function blogDate(slug) {
  const file = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return undefined;
  const { data } = matter(fs.readFileSync(file, 'utf8'));
  const value = data.dateModified || data.date;
  const parsed = value ? new Date(value) : null;
  return parsed && !Number.isNaN(parsed.getTime()) ? parsed.toISOString() : undefined;
}

/** File sorgente che determinano il contenuto di ogni URL. */
function sourcesFor(urlPath) {
  if (urlPath === '/') return ['src/app/page.tsx', 'src/app/HomeClient.tsx', 'src/components/sections/HomeHero.tsx'];
  if (urlPath === '/blog') return ['src/app/blog/page.tsx', 'src/app/blog/BlogList.tsx', 'content/blog'];
  if (urlPath.startsWith('/team/')) return ['src/app/team', 'src/lib/teamData.ts'];
  return [`src/app${urlPath}`];
}

/** Foto reali mostrate nella pagina: entrano nella image sitemap. */
const PAGE_IMAGES = {
  '/': ['/images/format/il-palqo/serata-envy-torino.webp'],
  '/chi-siamo': ['/images/format/il-palqo/serata-envy-torino.webp'],
  '/format/il-palqo': ['/images/format/il-palqo/serata-envy-torino.webp'],
  '/format/a-cena-con-il-bugiardo': ['/images/format/a-cena-con-il-bugiardo/card.webp'],
  '/format/cena-con-delitto': ['/images/format/cena-con-delitto/scena-tra-i-tavoli.webp', '/images/format/cena-con-delitto/compagnia-in-costume.webp', '/images/format/cena-con-delitto/manuel-epifani-in-scena.webp'],
  '/capodanno-torino': ['/images/eventi/capodanno/sala-bar.webp', '/images/eventi/capodanno/sala-palco.webp'],
  '/team/manuel': ['/images/team/emanuel-epifani.webp'],
  '/team/maurizio': ['/images/team/maurizio-percasi-v2.webp'],
};

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: SITE_URL,
  // robots.txt è servito dalla route nativa di Next.js in src/app/robots.ts.
  generateRobotsTxt: false,
  sitemapSize: 99999,
  generateIndexSitemap: false,
  autoLastmod: false,
  exclude: ['/success', '/admin', '/admin/*', '/api/*', '/checkout', '/checkout/*', '/robots.txt', '/case-study', '/gallery', '/checkin', '/profile', '/talents', '/talents/*'],
  additionalPaths: async (config) => [await config.transform(config, '/calendario')],
  priority: 0.7,
  changefreq: 'monthly',
  transform: async (config, urlPath) => {
    let priority = config.priority;
    let changefreq = config.changefreq;
    if (urlPath === '/') { priority = 1.0; changefreq = 'weekly'; }
    else if (urlPath.startsWith('/format')) priority = 0.9;
    else if (['/eventi-aziendali', '/eventi-privati', '/locali-partner', '/capodanno-torino'].includes(urlPath)) priority = 0.9;
    else if (urlPath === '/calendario') { priority = 0.8; changefreq = 'weekly'; }
    else if (urlPath.startsWith('/blog')) priority = 0.7;
    else if (['/privacy-policy', '/cookie-policy'].includes(urlPath)) { priority = 0.3; changefreq = 'yearly'; }

    const lastmod = urlPath.startsWith('/blog/')
      ? blogDate(urlPath.slice('/blog/'.length))
      : gitLastModified(sourcesFor(urlPath));

    const images = (PAGE_IMAGES[urlPath] || []).map((src) => ({ loc: new URL(src, SITE_URL) }));

    return {
      loc: urlPath,
      changefreq,
      priority,
      ...(lastmod ? { lastmod } : {}),
      ...(images.length ? { images } : {}),
    };
  },
};
