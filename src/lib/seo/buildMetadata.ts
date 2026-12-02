import type { Metadata } from 'next';
import { buildCanonicalUrl } from './buildCanonical';
import { resolveArticleImage, toAbsoluteUrl } from './resolveArticleImage';

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL;
const SITE_URL = (rawUrl && rawUrl !== 'undefined' ? rawUrl : 'https://www.writtenlyhub.com').replace(/\/$/, '');

export function buildMetadata({
  post,
  siteSettings,
  slug,
  pathPrefix = '/blog/',
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  post: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  siteSettings: any;
  slug: string;
  pathPrefix?: string;
}): Metadata {
  const seo = post?.seo || {};

  // SEO priority: Post Override -> Global SEO Settings -> Generated Default
  const seoTitle = seo.metaTitle || post?.title || siteSettings?.siteTitle || 'WrittenlyHub';
  const seoDescription = seo.metaDescription || post?.excerpt || siteSettings?.siteDescription || '';

  const canonicalUrl = buildCanonicalUrl(seo.canonicalUrl, slug, pathPrefix);

  // Robots Directives
  const isDraft = post?._status === 'draft';
  const globalRobots = siteSettings?.defaultRobots || {};
  const postRobots = seo.robots || {};

  let index = true;
  let follow = true;
  if (isDraft) {
    index = false;
  } else {
    // If post overrides are set (and not null), use them; otherwise use global defaults
    index = postRobots.index != null ? Boolean(postRobots.index) : (globalRobots.index != null ? Boolean(globalRobots.index) : true);
    if (postRobots.noindex === true || (postRobots.noindex == null && globalRobots.noindex === true)) {
      index = false;
    }
  }

  follow = postRobots.follow != null ? Boolean(postRobots.follow) : (globalRobots.follow != null ? Boolean(globalRobots.follow) : true);
  if (postRobots.nofollow === true || (postRobots.nofollow == null && globalRobots.nofollow === true)) {
    follow = false;
  }

  // max-image-preview:large is required for Google Discover and Google News
  const rawMaxImagePreview = postRobots['max-image-preview'] || postRobots.maxImagePreview || globalRobots['max-image-preview'] || globalRobots.maxImagePreview;
  const maxImagePreview = (rawMaxImagePreview || 'large') as 'none' | 'standard' | 'large';

  const maxSnippet = postRobots['max-snippet'] != null ? postRobots['max-snippet'] : (postRobots.maxSnippet != null ? postRobots.maxSnippet : (globalRobots['max-snippet'] != null ? globalRobots['max-snippet'] : globalRobots.maxSnippet));
  const maxVideoPreview = postRobots['max-video-preview'] != null ? postRobots['max-video-preview'] : (postRobots.maxVideoPreview != null ? postRobots.maxVideoPreview : (globalRobots['max-video-preview'] != null ? globalRobots['max-video-preview'] : globalRobots.maxVideoPreview));

  // Next.js metadata resolveRobots requires kebab-case keys ('max-image-preview') to output correct meta directives
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const robots: any = {
    index,
    follow,
    'max-image-preview': maxImagePreview,
    maxImagePreview,
  };

  if (postRobots.noarchive || globalRobots.noarchive) robots.noarchive = true;
  if (postRobots.nosnippet || globalRobots.nosnippet) robots.nosnippet = true;
  if (postRobots.noimageindex || globalRobots.noimageindex) robots.noimageindex = true;
  if (maxSnippet != null) {
    robots['max-snippet'] = maxSnippet;
    robots.maxSnippet = maxSnippet;
  }
  if (maxVideoPreview != null) {
    robots['max-video-preview'] = maxVideoPreview;
    robots.maxVideoPreview = maxVideoPreview;
  }

  // Explicit googleBot directives ensure Googlebot specifically receives max-image-preview:large
  robots.googleBot = {
    index,
    follow,
    'max-image-preview': maxImagePreview,
    ...(maxSnippet != null ? { 'max-snippet': maxSnippet } : {}),
    ...(maxVideoPreview != null ? { 'max-video-preview': maxVideoPreview } : {}),
    ...(robots.noarchive ? { noarchive: true } : {}),
    ...(robots.nosnippet ? { nosnippet: true } : {}),
    ...(robots.noimageindex ? { noimageindex: true } : {}),
  };

  // Resolve Article Image (prioritizes SEO OG -> Featured Hero -> Dynamic /api/og, never site logo)
  const resolvedImage = resolveArticleImage({
    post,
    siteUrl: SITE_URL,
  });

  const twitterCard = siteSettings?.defaultTwitterCard || 'summary_large_image';
  const authorName = post?.author?.name || 'WrittenlyHub';

  // Resolve custom twitter image if explicitly set in SEO, otherwise match openGraph
  const twitterMedia = seo.twitterImage && typeof seo.twitterImage === 'object' ? seo.twitterImage : null;
  const isTwitterSvg = twitterMedia && (twitterMedia.mimeType === 'image/svg+xml' || (typeof twitterMedia.url === 'string' && twitterMedia.url.toLowerCase().split('?')[0].endsWith('.svg')));
  const twitterImageUrl = (twitterMedia?.url && !isTwitterSvg)
    ? toAbsoluteUrl(twitterMedia.sizes?.og?.url || twitterMedia.url, SITE_URL)
    : resolvedImage.url;

  // Hreflang
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const alternates: any = {
    canonical: canonicalUrl,
    languages: {
      'en': canonicalUrl,
    }
  };

  return {
    title: seoTitle,
    description: seoDescription,
    alternates,
    robots,
    openGraph: {
      title: seo.ogTitle || seoTitle,
      description: seo.ogDescription || seoDescription,
      type: 'article',
      url: canonicalUrl,
      siteName: siteSettings?.siteTitle || 'WrittenlyHub',
      publishedTime: post?.publishedAt || post?.createdAt || undefined,
      modifiedTime: post?.lastUpdated || post?.updatedAt || undefined,
      authors: [authorName],
      images: [
        {
          url: resolvedImage.url,
          ...(resolvedImage.width ? { width: resolvedImage.width } : {}),
          ...(resolvedImage.height ? { height: resolvedImage.height } : {}),
          alt: resolvedImage.alt || seoTitle,
        },
      ],
    },
    twitter: {
      card: twitterCard,
      title: seo.twitterTitle || seo.ogTitle || seoTitle,
      description: seo.twitterDescription || seo.ogDescription || seoDescription,
      images: [twitterImageUrl],
    },
  };
}
