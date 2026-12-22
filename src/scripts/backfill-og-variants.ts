/**
 * Safe, idempotent backfill script to generate 1200x675 `og` image variants
 * for published articles whose featured/OG media has original width >= 1200px
 * and `sizes_og_url IS NULL`.
 *
 * Usage:
 *   npx tsx src/scripts/backfill-og-variants.ts           # dry-run (default)
 *   npx tsx src/scripts/backfill-og-variants.ts --apply   # generate files & update DB
 */
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { loadEnvConfig } = require('@next/env');
const pg = require('pg');
const sharp = require('sharp');

loadEnvConfig(process.cwd());

const APPLY = process.argv.includes('--apply');
const MEDIA_DIR = process.env.MEDIA_DIR || path.resolve(process.cwd(), 'public', 'media');
const TARGET_WIDTH = 1200;
const TARGET_HEIGHT = 675;

interface MediaRow {
  media_id: number;
  filename: string;
  url: string;
  width: number;
  height: number;
  mime_type: string;
}

async function main() {
  const uri = process.env.DATABASE_URI;
  if (!uri) {
    throw new Error('DATABASE_URI is not set');
  }

  const client = new pg.Client({ connectionString: uri });
  await client.connect();

  try {
    const res = await client.query(`
      SELECT DISTINCT
        m.id AS media_id,
        m.filename,
        m.url,
        m.width,
        m.height,
        m.mime_type
      FROM blogs b
      JOIN media m ON m.id = COALESCE(b.seo_og_image_id, b.featured_image_id)
      WHERE b._status = 'published'
        AND m.width >= ${TARGET_WIDTH}
        AND m.sizes_og_url IS NULL
        AND m.mime_type NOT LIKE '%svg%'
      ORDER BY m.id ASC
    `);

    const rows: MediaRow[] = res.rows;
    console.log(`[backfill-og-variants] Mode: ${APPLY ? 'APPLY' : 'DRY-RUN'}`);
    console.log(`[backfill-og-variants] Eligible published media (>= ${TARGET_WIDTH}px, missing og variant): ${rows.length}`);

    let generated = 0;
    let skipped = 0;

    for (const row of rows) {
      const srcPath = path.join(MEDIA_DIR, row.filename);
      if (!fs.existsSync(srcPath)) {
        console.warn(`  [SKIP] Missing file on disk: ${srcPath} (media_id=${row.media_id})`);
        skipped++;
        continue;
      }

      const ext = path.extname(row.filename) || '.png';
      const stem = path.basename(row.filename, ext);
      const ogFilename = `${stem}-${TARGET_WIDTH}x${TARGET_HEIGHT}${ext}`;
      const ogPath = path.join(MEDIA_DIR, ogFilename);
      const ogUrl = `/api/media/file/${encodeURIComponent(ogFilename)}`;

      if (!APPLY) {
        console.log(`  [DRY-RUN] media_id=${row.media_id} (${row.width}x${row.height}) -> ${ogFilename}`);
        continue;
      }

      const info = await sharp(srcPath)
        .resize(TARGET_WIDTH, TARGET_HEIGHT, {
          fit: 'cover',
          position: 'centre',
          withoutEnlargement: true,
        })
        .toFile(ogPath);

      await client.query(
        `UPDATE media
         SET sizes_og_url = $1,
             sizes_og_width = $2,
             sizes_og_height = $3,
             sizes_og_mime_type = $4,
             sizes_og_filesize = $5,
             sizes_og_filename = $6
         WHERE id = $7`,
        [ogUrl, info.width, info.height, row.mime_type, info.size, ogFilename, row.media_id],
      );

      console.log(`  [OK] media_id=${row.media_id} -> ${ogFilename} (${info.width}x${info.height}, ${info.size} bytes)`);
      generated++;
    }

    console.log(`[backfill-og-variants] Done. generated=${generated}, skipped=${skipped}, total=${rows.length}`);
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error('[backfill-og-variants] Fatal error:', err);
  process.exit(1);
});
