import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres';

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "blogs" ADD COLUMN IF NOT EXISTS "is_sponsored" boolean DEFAULT false;
    ALTER TABLE "blogs" ADD COLUMN IF NOT EXISTS "sponsor_name" varchar;
    ALTER TABLE "_blogs_v" ADD COLUMN IF NOT EXISTS "version_is_sponsored" boolean DEFAULT false;
    ALTER TABLE "_blogs_v" ADD COLUMN IF NOT EXISTS "version_sponsor_name" varchar;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "blogs" DROP COLUMN IF EXISTS "is_sponsored";
    ALTER TABLE "blogs" DROP COLUMN IF EXISTS "sponsor_name";
    ALTER TABLE "_blogs_v" DROP COLUMN IF EXISTS "version_is_sponsored";
    ALTER TABLE "_blogs_v" DROP COLUMN IF EXISTS "version_sponsor_name";
  `);
}
