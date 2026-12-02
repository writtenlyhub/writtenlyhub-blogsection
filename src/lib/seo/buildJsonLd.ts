import { buildCanonicalUrl } from './buildCanonical';
import { resolveArticleImage, toAbsoluteUrl } from './resolveArticleImage';

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL;
const SITE_URL = (rawUrl && rawUrl !== 'undefined' ? rawUrl : 'https://www.writtenlyhub.com').replace(/\/$/, '');

export function buildJsonLd({
  post,
  siteSettings,
  slug,
  pathPrefix = '/blog/',
  extractedFaqs = [],
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  post: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  siteSettings: any;
  slug: string;
  pathPrefix?: string;
  extractedFaqs?: { question: string; answer: string }[];
}): Record<string, any>[] {
  const seo = post?.seo || {};
  const globalSeo = siteSettings || {};

  const seoTitle = seo.metaTitle || post?.title || globalSeo?.siteTitle || 'WrittenlyHub';
  const seoDescription = seo.metaDescription || post?.excerpt || globalSeo?.siteDescription || '';

  const articleUrl = buildCanonicalUrl(seo.canonicalUrl, slug, pathPrefix);

  // Resolve article image using shared resolver (strictly consistent with OG and Twitter)
  const resolvedImage = resolveArticleImage({
    post,
    siteUrl: SITE_URL,
  });

  const authorObj = typeof post?.author === 'object' && post.author !== null ? post.author : null;
  const authorName = authorObj?.name || 'WrittenlyHub';
  const authorSlug = authorObj?.slug;
  const authorSameAs = [authorObj?.linkedin, authorObj?.twitter, authorObj?.website].filter(
    (u): u is string => typeof u === 'string' && u.trim().length > 0 && /^https?:\/\//i.test(u.trim()),
  );
  const publisherLogoUrl = globalSeo?.organizationSchema?.logo?.url
    ? toAbsoluteUrl(globalSeo.organizationSchema.logo.url, SITE_URL)
    : `${SITE_URL}/images/logos/logo.svg`;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tags = (post?.tags || []).map((t: any) => t.tag).filter(Boolean);
  const categoryName = post?.category && typeof post.category === 'object' ? post.category.title : undefined;

  const isNews = post?.contentType === 'news' || pathPrefix === '/news/' || pathPrefix.startsWith('/news');
  const schemaType = isNews ? 'NewsArticle' : 'BlogPosting';
  const schemaId = `${articleUrl}/#${isNews ? 'newsarticle' : 'blogposting'}`;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const schemas: Record<string, any>[] = [];

  // 1. Generated Article JSON-LD (NewsArticle for news, BlogPosting for blog)
  schemas.push({
    '@context': 'https://schema.org',
    '@type': schemaType,
    '@id': schemaId,
    headline: seoTitle,
    description: seoDescription,
    url: articleUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    image: {
      '@type': 'ImageObject',
      url: resolvedImage.url,
      ...(resolvedImage.width ? { width: resolvedImage.width } : {}),
      ...(resolvedImage.height ? { height: resolvedImage.height } : {}),
    },
    datePublished: post?.publishedAt || post?.createdAt || undefined,
    dateModified: post?.lastUpdated || post?.updatedAt || undefined,
    author: {
      '@type': 'Person',
      name: authorName,
      ...(authorSlug ? { url: `${SITE_URL}/author/${authorSlug}` } : {}),
      ...(authorSameAs.length > 0 ? { sameAs: authorSameAs } : {}),
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: globalSeo?.organizationSchema?.name || globalSeo?.siteTitle || 'WrittenlyHub',
      logo: {
        '@type': 'ImageObject',
        url: publisherLogoUrl,
        ...(globalSeo?.organizationSchema?.logo?.url ? {} : { width: 200, height: 34 }),
      },
    },
    isPartOf: { '@id': `${SITE_URL}/#website` },
    ...(tags.length > 0 ? { keywords: tags.join(', ') } : {}),
    ...(categoryName ? { articleSection: categoryName } : {}),
    inLanguage: 'en-US',
  });

  // 2. Generated Breadcrumb JSON-LD
  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: isNews ? 'News' : 'Blog',
        item: `${SITE_URL}${isNews ? '/news' : '/blog'}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post?.title || 'Article',
        item: articleUrl,
      },
    ],
  });

  // 3. Optional FAQ JSON-LD
  const manualFaqs = seo.jsonLd?.faq || [];
  const allFaqs = [...extractedFaqs, ...manualFaqs];
  if (allFaqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      mainEntity: allFaqs.map((faq: any) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  // 4. Optional HowTo JSON-LD
  const howTo = seo.jsonLd?.howTo;
  if (howTo && howTo.name && howTo.step && howTo.step.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: howTo.name,
      description: howTo.description,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      step: howTo.step.map((step: any) => ({
        '@type': 'HowToStep',
        name: step.name,
        text: step.text,
        url: step.url,
        ...(step.image?.url ? { image: toAbsoluteUrl(step.image.url, SITE_URL) } : {})
      }))
    });
  }

  // 5. Advanced Override JSON-LD
  const advancedOverrideStr = seo.jsonLd?.advancedOverride;
  if (advancedOverrideStr) {
    try {
      const parsedOverride = JSON.parse(advancedOverrideStr);
      if (Array.isArray(parsedOverride)) {
        schemas.push(...parsedOverride);
      } else if (typeof parsedOverride === 'object') {
        schemas.push(parsedOverride);
      }
    } catch (e) {
      console.error('Failed to parse advancedOverride JSON-LD', e);
    }
  }

  return schemas;
}
