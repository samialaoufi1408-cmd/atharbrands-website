import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SiteAnalytics } from '@/components/analytics/SiteAnalytics';
import { locales, Locale } from '@/content/site';
import { LightboxProvider } from '@/components/fx/Lightbox';
import { LightboxRoot } from '@/components/fx/Lightbox';
import { FloatingContact } from '@/components/sections/ProjectContact';
import { SHARE_IMAGE, SITE_URL } from '@/lib/case-metadata';
import { CONTACT_EMAIL, CONTACT_LINKEDIN, CONTACT_PHONE } from '@/lib/contact';
import { notFound } from 'next/navigation';
import '../globals.css';
import '../v4-arrow.css';

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export function htmlAttrs(locale: Locale) {
  return locale === 'ar'
    ? { lang: 'ar', dir: 'rtl' as const, className: 'font-ar' }
    : { lang: 'en', dir: 'ltr' as const, className: 'font-sans' };
}

export function generateMetadata({ params }: { params: { locale: Locale } }): Metadata {
  const ar = params.locale === 'ar';
  return {
    metadataBase: new URL(SITE_URL),
    title: ar
      ? 'تصميم هوية بصرية في الرياض | استوديو أثر ATHR BRANDS'
      : 'Brand Identity Design Studio in Riyadh | ATHR BRANDS',
    description: ar
      ? 'استوديو سعودي في الرياض لتصميم الهوية البصرية واستراتيجية العلامة: شعار، دليل هوية، تغليف وتطبيقات. اطّلع على أعمالنا وابدأ مشروعك.'
      : 'A Riyadh studio for brand strategy and visual identity: logo, brand guidelines, packaging and applications. See our work and start your project.',
    alternates: {
      canonical: `/${params.locale}`,
      languages: { en: '/en', ar: '/ar' },
    },
    openGraph: {
      type: 'website',
      locale: ar ? 'ar_SA' : 'en_US',
      siteName: 'ATHR BRANDS',
      title: ar
        ? 'تصميم هوية بصرية في الرياض | استوديو أثر ATHR BRANDS'
        : 'Brand Identity Design Studio in Riyadh | ATHR BRANDS',
      description: ar
        ? 'نحوّل الفكرة إلى نظام بصري واضح ومتماسك، من التموضع إلى كل نقطة تواصل.'
        : 'We turn ideas into clear, coherent visual systems—from positioning to every meaningful touchpoint.',
      images: [SHARE_IMAGE],
    },
    icons: {
      icon: '/favicon.svg',
      apple: '/apple-touch-icon.png',
    },
  };
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: Locale };
}) {
  if (!locales.includes(params.locale)) notFound();
  const attrs = htmlAttrs(params.locale);
  return (
    <html lang={attrs.lang} dir={attrs.dir} className={attrs.className}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=IBM+Plex+Sans+Arabic:wght@300;400;500&family=Manrope:wght@300;400;500&family=Noto+Naskh+Arabic:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              '@id': `${SITE_URL}/#studio`,
              name: 'ATHR BRANDS',
              alternateName: 'أثر لصناعة الهويات البصرية',
              url: SITE_URL,
              logo: `${SITE_URL}/apple-touch-icon.png`,
              image: `${SITE_URL}${SHARE_IMAGE.url}`,
              telephone: CONTACT_PHONE,
              description:
                params.locale === 'ar'
                  ? 'استوديو سعودي لاستراتيجية العلامة وتصميم الهوية البصرية'
                  : 'Saudi brand strategy and visual identity studio',
              address: {
                '@type': 'PostalAddress',
                addressLocality: params.locale === 'ar' ? 'الرياض' : 'Riyadh',
                addressCountry: 'SA',
              },
              areaServed: ['Saudi Arabia', 'GCC'],
              email: CONTACT_EMAIL,
              founder: {
                '@type': 'Person',
                name: params.locale === 'ar' ? 'سامي العوفي' : 'Sami Al Aoufi',
                sameAs: [CONTACT_LINKEDIN],
              },
            }),
          }}
        />
      </head>
      <body>
        <LightboxProvider>
          {children}
          <FloatingContact locale={params.locale} />
          <LightboxRoot />
        </LightboxProvider>
        <Suspense fallback={null}>
          <SiteAnalytics />
        </Suspense>
      </body>
    </html>
  );
}
