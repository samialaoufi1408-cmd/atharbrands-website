import type { MetadataRoute } from 'next';
import { CASE_SLUGS, SITE_URL } from '@/lib/case-metadata';
import { FEASIBILITY_PATHS } from '@/lib/feasibility-metadata';

/**
 * Date of the last meaningful content change per page. Update a date only when
 * that page's content changes: search engines ignore dates that prove inaccurate.
 */
const LAST_MODIFIED: Record<string, string> = {
  '': '2026-12-18',
  '/services/brand-identity': '2026-12-18',
  '/services/loyalty': '2026-09-11',
  '/services/feasibility': '2026-09-07',
  '/work/athrbrands': '2026-09-05',
  '/work/aevu': '2026-09-07',
  '/work/rahb-aldar': '2026-09-05',
  '/work/tatabu': '2026-09-05',
  '/work/wizan': '2026-09-06',
  '/work/sumra': '2026-09-09',
  '/work/dahsha': '2026-09-05',
  '/work/nabra': '2026-09-05',
};
const FEASIBILITY_STUDIES_MODIFIED = '2026-09-07';

export default function sitemap(): MetadataRoute.Sitemap {
  return (['en', 'ar'] as const).flatMap((locale) => ['', '/services/brand-identity', '/services/loyalty', ...CASE_SLUGS.map(slug => `/work/${slug}`), ...FEASIBILITY_PATHS].map(path => ({
    url: `${SITE_URL}/${locale}${path}`,
    lastModified: LAST_MODIFIED[path] ?? FEASIBILITY_STUDIES_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: path ? 0.8 : 1,
    alternates: {
      languages: { en: `${SITE_URL}/en${path}`, ar: `${SITE_URL}/ar${path}` },
    },
  })));
}
