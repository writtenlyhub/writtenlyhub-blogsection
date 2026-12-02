/**
 * Shared article image resolution for Open Graph, Twitter cards, and Schema.org JSON-LD.
 *
 * Rules:
 * - Prioritizes custom SEO OG image over featured hero image.
 * - Filters out invalid images (such as SVGs, which are incompatible with Open Graph and Discover).
 * - Reuses the 1200x675 `og` variant if available (for future uploads).
 * - Reuses the original image without artificial upscaling if the 1200x675 variant is not available.
 * - Falls back dynamically to /api/og?title=...&author=... when no valid image exists.
 * - NEVER falls back to the site logo for individual articles.
 * - Guarantees absolute URLs for all output images (ensuring production uses https://writtenlyhub.com, never localhost).
 */

export interface ResolvedArticleImage {
  url: string;
  width?: number;
  height?: number;
  alt: string;
  isFallback: boolean;
}

/**
 * Ensures a URL is absolute with protocol and host.
 * In production, guarantees that localhost URLs are rewritten to https://www.writtenlyhub.com.
 */
export function toAbsoluteUrl(url?: string | null, siteUrl?: string): string {
  if (!url) return '';
  const rawBase = (
    siteUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://www.writtenlyhub.com'
  ).replace(/\/$/, '');

  const isProd = process.env.NODE_ENV === 'production';
  // In production, ensure base domain is never localhost
  const effectiveBase = isProd && rawBase.includes('localhost')
    ? 'https://www.writtenlyhub.com'
    : rawBase;

  // If already an absolute URL:
  if (url.startsWith('http://') || url.startsWith('https://')) {
    try {
      const parsed = new URL(url);
      // If hostname is localhost or 127.0.0.1, rewrite to effectiveBase in production
      if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') {
        if (isProd || !effectiveBase.includes('localhost')) {
          return `${effectiveBase}${parsed.pathname}${parsed.search}`;
        }
      }
      return url;
    } catch {
      return url;
    }
  }

  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  return `${effectiveBase}${cleanPath}`;
}

/**
 * Checks whether an image candidate is a valid raster image.
 * SVGs are excluded because Open Graph, Twitter, Google News, and Discover
 * require raster images (PNG, JPEG, WebP, GIF).
 */
function isValidRasterMedia(media: any): boolean {
  if (!media || typeof media !== 'object' || !media.url) {
    return false;
  }

  if (media.mimeType === 'image/svg+xml') {
    return false;
  }

  if (typeof media.url === 'string') {
    const cleanUrl = media.url.split('?')[0].toLowerCase();
    if (cleanUrl.endsWith('.svg')) {
      return false;
    }
  }

  return true;
}

export function resolveArticleImage({
  post,
  siteUrl,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  post: any;
  siteUrl?: string;
}): ResolvedArticleImage {
  const rawBase = (
    siteUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://www.writtenlyhub.com'
  ).replace(/\/$/, '');

  const isProd = process.env.NODE_ENV === 'production';
  const effectiveSiteUrl = isProd && rawBase.includes('localhost')
    ? 'https://www.writtenlyhub.com'
    : rawBase;

  const seo = post?.seo || {};
  const postTitle = seo.ogTitle || seo.metaTitle || post?.title || 'WrittenlyHub';
  const authorName = post?.author?.name || 'WrittenlyHub';

  const candidateOgMedia = seo.ogImage && typeof seo.ogImage === 'object' ? seo.ogImage : null;
  const candidateFeaturedMedia = post?.featuredImage && typeof post.featuredImage === 'object' ? post.featuredImage : null;

  let chosenMedia: any = null;

  if (isValidRasterMedia(candidateOgMedia)) {
    chosenMedia = candidateOgMedia;
  } else if (isValidRasterMedia(candidateFeaturedMedia)) {
    chosenMedia = candidateFeaturedMedia;
  }

  if (chosenMedia) {
    // 1. Prefer the 1200x675 og variant if it has been generated (for new/reprocessed uploads)
    const ogSize = chosenMedia.sizes?.og;
    if (ogSize && ogSize.url) {
      return {
        url: toAbsoluteUrl(ogSize.url, effectiveSiteUrl),
        width: typeof ogSize.width === 'number' ? ogSize.width : 1200,
        height: typeof ogSize.height === 'number' ? ogSize.height : 675,
        alt: chosenMedia.alt || postTitle,
        isFallback: false,
      };
    }

    // 2. Reuse original image without artificial upscaling or distortion
    return {
      url: toAbsoluteUrl(chosenMedia.url, effectiveSiteUrl),
      width: typeof chosenMedia.width === 'number' ? chosenMedia.width : undefined,
      height: typeof chosenMedia.height === 'number' ? chosenMedia.height : undefined,
      alt: chosenMedia.alt || postTitle,
      isFallback: false,
    };
  }

  // 3. Dynamic OG fallback (NEVER use the site logo for an individual article)
  const encodedTitle = encodeURIComponent(postTitle);
  const encodedAuthor = encodeURIComponent(authorName);
  const dynamicOgUrl = `${effectiveSiteUrl}/api/og?title=${encodedTitle}&author=${encodedAuthor}`;

  return {
    url: dynamicOgUrl,
    width: 1200,
    height: 630,
    alt: postTitle,
    isFallback: true,
  };
}
