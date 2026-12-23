import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';

const BASE_URL = 'https://ryxtech.in';

/**
 * Real last-modified dates per route.
 *
 * Previously every entry used `new Date()`, so all 33 URLs shipped the identical
 * build timestamp and claimed to change on every deploy. Google ignores `lastmod`
 * once it proves inaccurate, which cost us the freshness signal entirely.
 *
 * Update the date here when a page's content actually changes — not on every build.
 * Blog dates are read from frontmatter and never appear in this map.
 */
const PAGE_LAST_MODIFIED: Record<string, string> = {
  '/': '2026-08-20',
  '/services': '2026-08-20',
  '/services/custom-software-development': '2026-08-20',
  '/services/web-application-development': '2026-08-20',
  '/services/ai-development': '2026-08-20',
  '/services/gst-billing-software': '2026-08-20',
  '/services/website-development-coimbatore': '2026-08-20',
  '/services/web-design-coimbatore': '2026-08-20',
  '/services/digital-marketing': '2026-08-20',
  '/clinics': '2026-12-04',
  '/portfolio': '2026-08-20',
  '/case-studies': '2026-12-10',
  '/pricing': '2026-08-20',
  '/contact': '2026-08-20',
  '/about': '2026-08-20',
  '/blog': '2026-08-20',
  '/terms': '2026-03-17',
};

interface RouteConfig {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}

/**
 * Priority reflects genuine importance to the business, not a flat 0.9 everywhere.
 * The custom-software hub carries the national head terms, so it sits just under home.
 */
const ROUTES: RouteConfig[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/services/custom-software-development', changeFrequency: 'weekly', priority: 0.95 },
  { path: '/services', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/services/web-application-development', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/services/ai-development', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/services/gst-billing-software', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/services/website-development-coimbatore', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/services/web-design-coimbatore', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/services/digital-marketing', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/clinics', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/portfolio', changeFrequency: 'monthly', priority: 0.8 },
  // /case-studies is left out while it has no published case study (the page is noindex then).
  { path: '/pricing', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.7 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = ROUTES.map((route) => ({
    url: route.path === '/' ? BASE_URL : `${BASE_URL}${route.path}`,
    lastModified: new Date(PAGE_LAST_MODIFIED[route.path] ?? '2026-08-20'),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // Blog posts carry their real publication date from frontmatter
  const blogPages: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages];
}
