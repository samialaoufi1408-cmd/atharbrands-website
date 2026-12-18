import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/content/site';
import { Seal } from '@/components/brand/Seal';
import { StudioContact } from '@/components/sections/StudioContact';
import { whatsappUrl } from '@/lib/contact';
import { SHARE_IMAGE, SITE_URL } from '@/lib/case-metadata';
import shared from '../loyalty/loyalty.module.css';
import styles from './brand-identity.module.css';

const PATH = '/services/brand-identity';

const COPY = {
  ar: {
    title: 'تصميم الهوية البصرية: الشعار والدليل والتطبيقات',
    description: 'تصميم هوية بصرية متكاملة لمشروعك من استوديو أثر في الرياض: شعار، ألوان وخطوط، دليل استخدام، تغليف ومطبوعات. تعرّف على المخرجات والمراحل واطلب عرضك.',
    service: 'تصميم الهوية البصرية',
    home: 'الرئيسية', language: 'EN', label: 'خدمات أثر · الرياض',
    headline: 'تصميم هوية بصرية', accent: 'تعبّر عن مشروعك.',
    intro: 'نصمّم هوية تجمع الشعار والألوان والخطوط وقواعد الاستخدام في نظام واحد، لتظهر علامتك بالشكل نفسه على اللوحة والعبوة والشاشة. نعمل من الرياض مع العلامات في المملكة والخليج.',
    cta: 'اطلب عرض هويتك', whatsapp: 'ناقش مشروعك عبر واتساب',
    heroAlt: 'زجاجة عطر إيڤو وعلبتها، هوية وتغليف من مشروع تصوري لاستوديو أثر',
    scopeTitle: 'ماذا تشمل الهوية البصرية؟',
    scopeLead: 'الشعار جزء من الهوية، وليس الهوية كلها. نتفق معك على ما يحتاجه مشروعك من هذه المخرجات، ونوضّحه في عرض السعر.',
    scope: [
      ['الشعار ونسخه', 'شعار أساسي ونسخ تناسب المساحات المختلفة والخلفيات الفاتحة والداكنة، بالعربية أو الإنجليزية أو كلتيهما.'],
      ['الألوان والخطوط', 'لوحة ألوان وخطوط تعمل معًا، مع توضيح دور كل منها ومتى يُستخدم.'],
      ['العناصر البصرية', 'أنماط وأشكال وأسلوب للصور، تجعل علامتك معروفة حتى حين لا يظهر الشعار.'],
      ['دليل استخدام الهوية', 'قواعد واضحة يرجع إليها فريقك والمطبعة والمصمم، فيبقى التطبيق متسقًا.'],
      ['التغليف والمطبوعات', 'تطبيق الهوية على العبوات والأكياس والبطاقات والمطبوعات التي يحتاجها نشاطك.'],
      ['قوالب المحتوى الرقمي', 'قوالب لحسابات التواصل الاجتماعي تحافظ على شكل علامتك في كل منشور.'],
    ],
    fitTitle: 'متى تحتاج هوية بصرية؟',
    fit: [
      ['تطلق مشروعًا جديدًا', 'لديك الفكرة والاسم، وتريد أن تبدأ بمظهر واضح بدل تغييره بعد الافتتاح.'],
      ['هويتك الحالية لا تشبهك', 'تطوّر نشاطك أو تغيّر جمهورك، وبقي الشعار والتصاميم كما كانت.'],
      ['تصاميمك غير متسقة', 'كل منشور وعبوة ولوحة بشكل مختلف، لأن القواعد غير مكتوبة.'],
      ['تتوسع في فروع أو منتجات', 'تحتاج نظامًا يكبر مع نشاطك من غير أن تعيد التصميم كل مرة.'],
    ],
    workTitle: 'نماذج من تصميم الهويات',
    workLead: 'مشاريع تصورية طوّرها الاستوديو، تعرض طريقة التفكير من الاستراتيجية إلى التطبيق.',
    concept: 'مشروع تصوري', allWork: 'استكشف جميع الأعمال',
    work: [
      ['sumra', 'سُمرة', 'هوية محمصة ومقهى قهوة مختصة', '/assets/studies/sumra/full-v3.webp', 'أكواب وأكياس وعلبة تغليف بهوية سُمرة البصرية'],
      ['rahb-aldar', 'رَحْب الدار', 'هوية شركة تطوير عقاري سكني', '/assets/studies/rahb-aldar/hero.webp', 'تطبيقات هوية رَحْب الدار للتطوير العقاري'],
      ['nabra', 'نبرأ', 'هوية مركز طبي متعدد التخصصات', '/assets/nabra/stationery.webp', 'مطبوعات بهوية مركز نبرأ الطبي'],
    ],
    stepsTitle: 'كيف نصمّم هويتك؟',
    steps: [
      ['نفهم مشروعك', 'نناقش النشاط والجمهور والمنافسين، ثم نتفق على نطاق العمل والمخرجات والجدول الزمني.'],
      ['نحدد الاتجاه', 'نصوغ أساس العلامة والتوجه الإبداعي، ونراجعهما معك قبل التوسع في التصميم.'],
      ['نصمّم ونراجع', 'نطوّر الشعار والنظام البصري والتطبيقات، ونراجعها معك وفق مراحل الاعتماد المتفق عليها.'],
      ['نسلّم ونوضح', 'نسلّم الملفات ودليل الاستخدام، ونشرح طريقة تطبيق الهوية باتساق.'],
    ],
    faqTitle: 'أسئلة شائعة عن تصميم الهوية البصرية',
    faq: [
      ['ما الفرق بين الشعار والهوية البصرية؟', 'الشعار علامة واحدة تميّز مشروعك. الهوية البصرية هي النظام الكامل حوله: الألوان والخطوط والعناصر وقواعد الاستخدام والتطبيقات.'],
      ['كم سعر تصميم الهوية البصرية؟', 'يتحدد السعر بحسب عدد المخرجات والتطبيقات، وحاجة المشروع إلى استراتيجية أو تسمية. تحصل على عرض يوضّح النطاق والمدة والتكلفة قبل البدء.'],
      ['كم يستغرق التصميم؟', 'تختلف المدة بحسب النطاق وسرعة المراجعة والاعتماد. نحدد جدولًا زمنيًا لكل مرحلة في العرض.'],
      ['ما الملفات التي أستلمها؟', 'تستلم الملفات المتفق عليها ودليل الاستخدام. نحدد الصيغ في العرض بحسب استخدامك: الطباعة أو الشاشات أو التواصل الاجتماعي.'],
      ['هل تطوّرون هوية قائمة؟', 'نعم. نراجع هويتك الحالية ونحدد معك ما يستحق البقاء وما يحتاج إلى تطوير أو إعادة تصميم.'],
      ['هل أحتاج استراتيجية قبل الهوية؟', 'إذا كان جمهورك وتموضعك واضحين نبدأ بالتصميم. وإذا لم يتضحا بعد، نقترح مرحلة استراتيجية قصيرة تبني عليها الهوية.'],
      ['هل تعملون مع مشاريع خارج الرياض؟', 'نعم، نعمل من الرياض مع العلامات في مختلف مناطق المملكة ودول الخليج.'],
    ],
    footer: 'استكشف أعمال أثر وخدماتها',
  },
  en: {
    title: 'Brand Identity Design: Logo, Guidelines, Applications',
    description: 'Complete brand identity design from ATHR in Riyadh: logo, color and type, brand guidelines, packaging and print. See the deliverables and process, then request a quote.',
    service: 'Brand identity design',
    home: 'Home', language: 'العربية', label: 'ATHR services · Riyadh',
    headline: 'Brand identity design', accent: 'that fits your business.',
    intro: 'We design logo, color, typography and usage rules as one system, so your brand looks the same on a sign, a pack and a screen. Based in Riyadh, we work with brands across Saudi Arabia and the GCC.',
    cta: 'Request an identity quote', whatsapp: 'Discuss your project on WhatsApp',
    heroAlt: 'AEVU perfume bottle and box, identity and packaging from a concept project by ATHR',
    scopeTitle: 'What does a brand identity include?',
    scopeLead: 'A logo is one part of an identity. We agree with you on which of these deliverables your project needs and list them in the proposal.',
    scope: [
      ['Logo and variations', 'A primary logo with versions for different spaces and for light and dark backgrounds, in Arabic, English or both.'],
      ['Color and typography', 'A palette and typefaces that work together, with a clear role for each.'],
      ['Visual elements', 'Patterns, shapes and an image style that keep your brand recognizable even without the logo.'],
      ['Brand guidelines', 'Clear rules your team, printer and designers can follow to stay consistent.'],
      ['Packaging and print', 'The identity applied to the packs, bags, cards and printed items your business needs.'],
      ['Digital content templates', 'Social media templates that keep your brand consistent in every post.'],
    ],
    fitTitle: 'When do you need a brand identity?',
    fit: [
      ['You are launching', 'You have the idea and the name, and want to open with a clear look rather than change it later.'],
      ['Your identity no longer fits', 'Your business or audience has changed, but the logo and designs have not.'],
      ['Your designs are inconsistent', 'Every post, pack and sign looks different because the rules were never written down.'],
      ['You are adding branches or products', 'You need a system that grows with the business without a redesign each time.'],
    ],
    workTitle: 'Identity design examples',
    workLead: 'Concept projects developed by the studio, showing how we think from strategy to application.',
    concept: 'Concept project', allWork: 'Explore all work',
    work: [
      ['sumra', 'SUMRA', 'Specialty coffee roastery and café identity', '/assets/studies/sumra/full-v3.webp', 'Cups, bags and packaging in the SUMRA visual identity'],
      ['rahb-aldar', 'RAHB ALDAR', 'Residential developer identity', '/assets/studies/rahb-aldar/hero.webp', 'RAHB ALDAR real estate identity applications'],
      ['nabra', 'NABRA', 'Multidisciplinary medical center identity', '/assets/nabra/stationery.webp', 'NABRA medical center stationery'],
    ],
    stepsTitle: 'How we design your identity',
    steps: [
      ['Understand', 'We discuss your business, audience and competitors, then agree on scope, deliverables and timing.'],
      ['Set the direction', 'We define the brand foundations and creative direction, and review both with you before developing the design.'],
      ['Design and review', 'We develop the logo, visual system and applications, with reviews at the agreed approval stages.'],
      ['Deliver and explain', 'We hand over the files and guidelines, and explain how to apply the identity consistently.'],
    ],
    faqTitle: 'Brand identity design questions',
    faq: [
      ['What is the difference between a logo and a brand identity?', 'A logo is a single mark that distinguishes your business. A brand identity is the full system around it: color, typography, visual elements, usage rules and applications.'],
      ['How much does brand identity design cost?', 'Pricing depends on the number of deliverables and applications, and on whether the project needs strategy or naming. Your proposal sets out scope, timing and cost before work begins.'],
      ['How long does it take?', 'It depends on scope and on how quickly reviews and approvals happen. The proposal includes a schedule for each stage.'],
      ['Which files will I receive?', 'You receive the agreed files and the guidelines. We set the formats in the proposal around your use: print, screens or social media.'],
      ['Can you develop an existing identity?', 'Yes. We review what you have and agree on what to keep, what to develop and what to redesign.'],
      ['Do I need strategy before identity?', 'If your audience and positioning are clear, we start with design. If they are not, we suggest a short strategy stage to build the identity on.'],
      ['Do you work with businesses outside Riyadh?', 'Yes. From Riyadh we work with brands across Saudi Arabia and the GCC.'],
    ],
    footer: 'Explore ATHR’s work and services',
  },
} as const;

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = params.locale === 'en' ? 'en' : 'ar';
  const c = COPY[locale];
  return {
    title: `${c.title} | ${locale === 'ar' ? 'أثر' : 'ATHR'}`,
    description: c.description,
    alternates: { canonical: `/${locale}${PATH}`, languages: { ar: `/ar${PATH}`, en: `/en${PATH}` } },
    openGraph: { type: 'website', siteName: 'ATHR BRANDS', locale: locale === 'ar' ? 'ar_SA' : 'en_US', title: c.title, description: c.description, url: `/${locale}${PATH}`, images: [SHARE_IMAGE] },
  };
}

export default function BrandIdentityPage({ params }: { params: { locale: string } }) {
  if (!locales.includes(params.locale as Locale)) notFound();
  const locale = params.locale as Locale;
  const c = COPY[locale];
  const ar = locale === 'ar';
  const url = `${SITE_URL}/${locale}${PATH}`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', '@id': `${url}#service`, name: c.service, serviceType: c.service, description: c.description, url, provider: { '@id': `${SITE_URL}/#studio` }, areaServed: ['Saudi Arabia', 'GCC'] },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: c.home, item: `${SITE_URL}/${locale}` },
        { '@type': 'ListItem', position: 2, name: c.service, item: url },
      ] },
    ],
  };
  return (
    <div className={shared.page} lang={locale} dir={ar ? 'rtl' : 'ltr'}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}/>
      <header className={shared.header}>
        <Link href={`/${locale}`} className={shared.brand} aria-label={ar ? 'أثر براند الرئيسية' : 'ATHR BRANDS home'}><Seal variant="full" idSuffix="identity-nav"/><span>ATHR BRANDS</span></Link>
        <nav aria-label={ar ? 'تنقل الخدمة' : 'Service navigation'}><Link href={`/${locale}`}>{c.home}</Link><Link href={`/${ar ? 'en' : 'ar'}${PATH}`} lang={ar ? 'en' : 'ar'}>{c.language}</Link></nav>
      </header>
      <main>
        <section className={shared.hero}>
          <div><p className={shared.eyebrow}>{c.label}</p><h1>{c.headline}{' '}<span>{c.accent}</span></h1><p className={shared.intro}>{c.intro}</p><div className={shared.actions}><a className={shared.button} href="#contact">{c.cta}</a><a className={shared.textLink} href={whatsappUrl(locale)} target="_blank" rel="noopener noreferrer">{c.whatsapp}</a></div></div>
          <Image className={styles.heroImage} src="/assets/studies/aevu/hero.webp" alt={c.heroAlt} width={1122} height={1402} priority sizes="(max-width: 760px) calc(100vw - 48px), 480px"/>
        </section>
        <section className={shared.scope} aria-labelledby="scope-title"><h2 id="scope-title">{c.scopeTitle}</h2><p className={styles.lead}>{c.scopeLead}</p><div className={shared.grid}>{c.scope.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></section>
        <section className={shared.process} aria-labelledby="fit-title"><h2 id="fit-title">{c.fitTitle}</h2><div className={shared.steps}>{c.fit.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></section>
        <section className={styles.work} aria-labelledby="work-title">
          <h2 id="work-title">{c.workTitle}</h2><p className={styles.lead}>{c.workLead}</p>
          <div className={styles.cards}>{c.work.map(([slug, name, sector, src, alt]) => <Link key={slug} href={`/${locale}/work/${slug}`}><Image src={src} alt={alt} width={1536} height={1024} sizes="(max-width: 760px) calc(100vw - 48px), 400px"/><p className={styles.tag}>{c.concept}</p><h3>{name}</h3><p>{sector}</p></Link>)}</div>
          <Link className={styles.more} href={`/${locale}#work`}>{c.allWork}</Link>
        </section>
        <section className={shared.process} aria-labelledby="steps-title"><h2 id="steps-title">{c.stepsTitle}</h2><ol className={shared.steps}>{c.steps.map(([title, body], i) => <li key={title}><span aria-hidden="true">0{i + 1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol></section>
        <section className={shared.faq} aria-labelledby="faq-title"><h2 id="faq-title">{c.faqTitle}</h2>{c.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
        <StudioContact locale={locale} service="identity"/>
      </main>
      <footer className={shared.footer}><span>ATHR BRANDS</span><Link href={`/${locale}`}>{c.footer}</Link></footer>
    </div>
  );
}
