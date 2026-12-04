import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_welcome_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`tone\` text DEFAULT 'body',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_landing_welcome\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_welcome_paragraphs_order_idx\` ON \`pages_blocks_landing_welcome_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_welcome_paragraphs_parent_id_idx\` ON \`pages_blocks_landing_welcome_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_welcome_paragraphs_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_landing_welcome_paragraphs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_landing_welcome_paragraphs_locales_locale_paren\` ON \`pages_blocks_landing_welcome_paragraphs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_welcome_paragraphs_locales_parent_i_idx\` ON \`pages_blocks_landing_welcome_paragraphs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_welcome\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`background_id\` integer,
  	\`block_name\` text,
  	FOREIGN KEY (\`background_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_welcome_order_idx\` ON \`pages_blocks_landing_welcome\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_welcome_parent_id_idx\` ON \`pages_blocks_landing_welcome\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_welcome_path_idx\` ON \`pages_blocks_landing_welcome\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_welcome_background_idx\` ON \`pages_blocks_landing_welcome\` (\`background_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_welcome_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_landing_welcome\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_landing_welcome_locales_locale_parent_id_unique\` ON \`pages_blocks_landing_welcome_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_welcome_locales_parent_id_idx\` ON \`pages_blocks_landing_welcome_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_welcome_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`tone\` text DEFAULT 'body',
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_landing_welcome\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_welcome_paragraphs_order_idx\` ON \`_pages_v_blocks_landing_welcome_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_welcome_paragraphs_parent_id_idx\` ON \`_pages_v_blocks_landing_welcome_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_welcome_paragraphs_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_landing_welcome_paragraphs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_landing_welcome_paragraphs_locales_locale_pa\` ON \`_pages_v_blocks_landing_welcome_paragraphs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_welcome_paragraphs_locales_paren_idx\` ON \`_pages_v_blocks_landing_welcome_paragraphs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_welcome\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`background_id\` integer,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`background_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_welcome_order_idx\` ON \`_pages_v_blocks_landing_welcome\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_welcome_parent_id_idx\` ON \`_pages_v_blocks_landing_welcome\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_welcome_path_idx\` ON \`_pages_v_blocks_landing_welcome\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_welcome_background_idx\` ON \`_pages_v_blocks_landing_welcome\` (\`background_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_welcome_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_landing_welcome\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_landing_welcome_locales_locale_parent_id_uni\` ON \`_pages_v_blocks_landing_welcome_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_welcome_locales_parent_id_idx\` ON \`_pages_v_blocks_landing_welcome_locales\` (\`_parent_id\`);`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`pages_blocks_landing_welcome_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_landing_welcome_paragraphs_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_landing_welcome\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_landing_welcome_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_welcome_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_welcome_paragraphs_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_welcome\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_welcome_locales\`;`)
}
