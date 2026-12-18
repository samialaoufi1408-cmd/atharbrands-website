import { describe, it, expect } from 'vitest';
import sitemap from '../app/sitemap';
import robots from '../app/robots';
import { generateMetadata } from '../app/[locale]/layout';
import { CASE_SLUGS, SITE_URL, caseMetadata } from '../lib/case-metadata';
import { generateMetadata as identityMetadata } from '../app/[locale]/services/brand-identity/page';
import { FEASIBILITY_PATHS, feasibilityMetadata } from '../lib/feasibility-metadata';

describe('SEO', () => {
  it('sitemap covers both locales with hreflang alternates', () => {
    const s = sitemap();
    expect(s).toHaveLength(40);
    for (const entry of s) expect(entry.lastModified, entry.url).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    for (const locale of ['ar', 'en']) {
      expect(s.map(e => e.url)).toContain(`${SITE_URL}/${locale}/services/brand-identity`);
      expect(s.map(e => e.url)).toContain(`${SITE_URL}/${locale}`);
      for (const slug of CASE_SLUGS) expect(s.map(e => e.url)).toContain(`${SITE_URL}/${locale}/work/${slug}`);
      for (const path of FEASIBILITY_PATHS) {
        expect(s.map(e => e.url)).toContain(`${SITE_URL}/${locale}${path}`);
      }
    }
    expect(s[0].alternates?.languages).toEqual({
      en: `${SITE_URL}/en`,
      ar: `${SITE_URL}/ar`,
    });
  });

  it('robots disallows /admin and links the sitemap', () => {
    const r = robots();
    const raw = JSON.stringify(r);
    expect(raw).toContain('/admin');
    expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });

  it('AR metadata is in Arabic and both locales share the same alternates', () => {
    const m = generateMetadata({ params: { locale: 'ar' } });
    expect(String(m.title)).toContain('أثر');
    expect(m.alternates?.languages).toEqual({ en: '/en', ar: '/ar' });
    expect(m.openGraph?.locale).toBe('ar_SA');
  });

  it('targets brand identity design in Riyadh on the home and service pages', () => {
    expect(String(generateMetadata({ params: { locale: 'ar' } }).title)).toContain('تصميم هوية بصرية في الرياض');
    for (const locale of ['ar', 'en'] as const) {
      const m = identityMetadata({ params: { locale } });
      expect(m.alternates?.canonical).toBe(`/${locale}/services/brand-identity`);
      expect(m.alternates?.languages).toEqual({ ar: '/ar/services/brand-identity', en: '/en/services/brand-identity' });
      expect(m.title).not.toBe(generateMetadata({ params: { locale } }).title);
    }
  });

  it('gives every case its own canonical, translated alternates and title', () => {
    const titles = new Set();
    for (const locale of ['ar', 'en'] as const) for (const slug of CASE_SLUGS) {
      const m = caseMetadata(locale, slug);
      expect(m.alternates?.canonical).toBe(`/${locale}/work/${slug}`);
      expect(m.alternates?.languages).toEqual({ ar: `/ar/work/${slug}`, en: `/en/work/${slug}` });
      expect(m.description).toBeTruthy();
      titles.add(m.title);
    }
    expect(titles.size).toBe(16);
  });

  it('keeps the feasibility service and example independently addressable in both languages', () => {
    const titles = new Set();
    for (const locale of ['ar', 'en'] as const) for (const example of [false, true]) {
      const path = example ? '/work/sumra/feasibility' : '/services/feasibility';
      const metadata = feasibilityMetadata(locale, example);
      expect(metadata.alternates?.canonical).toBe(`/${locale}${path}`);
      expect(metadata.alternates?.languages).toEqual({ ar: `/ar${path}`, en: `/en${path}` });
      expect(metadata.description).toBeTruthy();
      titles.add(metadata.title);
    }
    expect(titles.size).toBe(4);
  });
});
