import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres';

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    DO $$ BEGIN
      CREATE TYPE "public"."enum_blogs_content_type" AS ENUM('blog', 'news');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    DO $$ BEGIN
      CREATE TYPE "public"."enum__blogs_v_version_content_type" AS ENUM('blog', 'news');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    ALTER TABLE "blogs" ADD COLUMN IF NOT EXISTS "content_type" "public"."enum_blogs_content_type" DEFAULT 'blog';
    ALTER TABLE "_blogs_v" ADD COLUMN IF NOT EXISTS "version_content_type" "public"."enum__blogs_v_version_content_type" DEFAULT 'blog';
    ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "website" varchar;
    ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "verified" boolean DEFAULT true;
  `);
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Intentional no-op: these columns (blogs.content_type, _blogs_v.version_content_type,
  // users.website, users.verified) already existed in production before this reconciliation
  // migration was created and must never be dropped during a rollback.
}
