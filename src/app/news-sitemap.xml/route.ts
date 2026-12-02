import { getPayloadClient } from '@/lib/api/payload';
import { buildCanonicalUrl } from '@/lib/seo/buildCanonical';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const FORTY_EIGHT_HOURS_MS = 48 * 60 * 60 * 1000;

type NewsSitemapPost = {
  slug?: string | null;
  title?: string | null;
  contentType?: 'blog' | 'news' | string | null;
  publishedAt?: string | null;
  seo?: {
    canonicalUrl?: string | null;
    robots?: {
      index?: boolean;
      noindex?: boolean;
    } | null;
  } | null;
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const cutoffDate = new Date(Date.now() - FORTY_EIGHT_HOURS_MS);
  const cutoffIso = cutoffDate.toISOString();

  const items: string[] = [];

  try {
    const payload = await getPayloadClient();
    const siteSettings = (await payload.findGlobal({
      slug: 'site-settings',
      depth: 0,
    })) as {
      defaultRobots?: { index?: boolean; noindex?: boolean };
    };
    const defaultRobots = siteSettings?.defaultRobots || {};

    const result = await payload.find({
      collection: 'blogs',
      where: {
        and: [
          { _status: { equals: 'published' } },
          { contentType: { equals: 'news' } },
          { publishedAt: { greater_than_equal: cutoffIso } },
        ],
      },
      pagination: false,
      depth: 0,
      sort: '-publishedAt',
    });

    const posts = result.docs as NewsSitemapPost[];

    for (const post of posts) {
      const slug = post.slug?.trim();
      const title = post.title?.trim();
      const publishedAt = post.publishedAt;
      if (!slug || !title || !publishedAt) continue;

      const publishedTime = new Date(publishedAt).getTime();
      if (Number.isNaN(publishedTime) || publishedTime < cutoffDate.getTime()) {
        continue;
      }

      const postRobots = post.seo?.robots || {};
      const isNoindex =
        postRobots.noindex === true ||
        (postRobots.noindex !== false && defaultRobots.noindex === true) ||
        postRobots.index === false ||
        (postRobots.index !== true && defaultRobots.index === false);

      if (isNoindex) continue;

      const canonical = buildCanonicalUrl(post.seo?.canonicalUrl, slug, '/news/');
      const isoDate = new Date(publishedTime).toISOString();

      items.push(
        `  <url>\n` +
          `    <loc>${escapeXml(canonical)}</loc>\n` +
          `    <news:news>\n` +
          `      <news:publication>\n` +
          `        <news:name>WrittenlyHub</news:name>\n` +
          `        <news:language>en</news:language>\n` +
          `      </news:publication>\n` +
          `      <news:publication_date>${escapeXml(isoDate)}</news:publication_date>\n` +
          `      <news:title>${escapeXml(title)}</news:title>\n` +
          `    </news:news>\n` +
          `  </url>`,
      );
    }
  } catch (error) {
    console.error('[news-sitemap.xml] Failed to generate news sitemap:', error);
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n` +
    `        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n` +
    (items.length > 0 ? `${items.join('\n')}\n` : '') +
    `</urlset>\n`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
