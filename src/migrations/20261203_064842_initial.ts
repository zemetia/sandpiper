import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_hero_slides\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`photo_left_id\` integer,
  	\`photo_right_id\` integer,
  	FOREIGN KEY (\`photo_left_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photo_right_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_landing_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_hero_slides_order_idx\` ON \`pages_blocks_landing_hero_slides\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_hero_slides_parent_id_idx\` ON \`pages_blocks_landing_hero_slides\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_hero_slides_photo_left_idx\` ON \`pages_blocks_landing_hero_slides\` (\`photo_left_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_hero_slides_photo_right_idx\` ON \`pages_blocks_landing_hero_slides\` (\`photo_right_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`autoplay\` numeric DEFAULT 6,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_hero_order_idx\` ON \`pages_blocks_landing_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_hero_parent_id_idx\` ON \`pages_blocks_landing_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_hero_path_idx\` ON \`pages_blocks_landing_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_hero_link_link_reference_idx\` ON \`pages_blocks_landing_hero\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_hero_locales\` (
  	\`eyebrow\` text,
  	\`headline\` text,
  	\`link_label\` text,
  	\`info\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_landing_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_landing_hero_locales_locale_parent_id_unique\` ON \`pages_blocks_landing_hero_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_hero_locales_parent_id_idx\` ON \`pages_blocks_landing_hero_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_favorites_dishes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`menu_item_id\` integer,
  	\`image_id\` integer,
  	FOREIGN KEY (\`menu_item_id\`) REFERENCES \`menu_items\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_landing_favorites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_favorites_dishes_order_idx\` ON \`pages_blocks_landing_favorites_dishes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_favorites_dishes_parent_id_idx\` ON \`pages_blocks_landing_favorites_dishes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_favorites_dishes_menu_item_idx\` ON \`pages_blocks_landing_favorites_dishes\` (\`menu_item_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_favorites_dishes_image_idx\` ON \`pages_blocks_landing_favorites_dishes\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_favorites_dishes_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`tag\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_landing_favorites_dishes\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_landing_favorites_dishes_locales_locale_parent_\` ON \`pages_blocks_landing_favorites_dishes_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_favorites_dishes_locales_parent_id_idx\` ON \`pages_blocks_landing_favorites_dishes_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_favorites\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`menu_link_type\` text DEFAULT 'reference',
  	\`menu_link_new_tab\` integer,
  	\`menu_link_reference_id\` integer,
  	\`menu_link_url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`menu_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_favorites_order_idx\` ON \`pages_blocks_landing_favorites\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_favorites_parent_id_idx\` ON \`pages_blocks_landing_favorites\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_favorites_path_idx\` ON \`pages_blocks_landing_favorites\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_favorites_menu_link_menu_link_refer_idx\` ON \`pages_blocks_landing_favorites\` (\`menu_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_favorites_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`menu_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_landing_favorites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_landing_favorites_locales_locale_parent_id_uniq\` ON \`pages_blocks_landing_favorites_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_favorites_locales_parent_id_idx\` ON \`pages_blocks_landing_favorites_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_social_photos\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`platform\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_landing_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_social_photos_order_idx\` ON \`pages_blocks_landing_social_photos\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_social_photos_parent_id_idx\` ON \`pages_blocks_landing_social_photos\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_social_photos_image_idx\` ON \`pages_blocks_landing_social_photos\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_social_photos_locales\` (
  	\`stat\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_landing_social_photos\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_landing_social_photos_locales_locale_parent_id_\` ON \`pages_blocks_landing_social_photos_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_social_photos_locales_parent_id_idx\` ON \`pages_blocks_landing_social_photos_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_social\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`follow_platform\` text DEFAULT 'instagram',
  	\`follow_name\` text,
  	\`follow_handle\` text,
  	\`follow_link_type\` text DEFAULT 'reference',
  	\`follow_link_new_tab\` integer,
  	\`follow_link_reference_id\` integer,
  	\`follow_link_url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`follow_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_social_order_idx\` ON \`pages_blocks_landing_social\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_social_parent_id_idx\` ON \`pages_blocks_landing_social\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_social_path_idx\` ON \`pages_blocks_landing_social\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_social_follow_link_follow_link_refe_idx\` ON \`pages_blocks_landing_social\` (\`follow_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_landing_social_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`follow_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_landing_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_landing_social_locales_locale_parent_id_unique\` ON \`pages_blocks_landing_social_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_landing_social_locales_parent_id_idx\` ON \`pages_blocks_landing_social_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_home_hero_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_home_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_links_order_idx\` ON \`pages_blocks_home_hero_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_links_parent_id_idx\` ON \`pages_blocks_home_hero_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_links_link_link_reference_idx\` ON \`pages_blocks_home_hero_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_home_hero_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_home_hero_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_home_hero_links_locales_locale_parent_id_unique\` ON \`pages_blocks_home_hero_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_links_locales_parent_id_idx\` ON \`pages_blocks_home_hero_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_home_hero_slides\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`menu_item_id\` integer,
  	\`image_id\` integer,
  	FOREIGN KEY (\`menu_item_id\`) REFERENCES \`menu_items\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_home_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_slides_order_idx\` ON \`pages_blocks_home_hero_slides\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_slides_parent_id_idx\` ON \`pages_blocks_home_hero_slides\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_slides_menu_item_idx\` ON \`pages_blocks_home_hero_slides\` (\`menu_item_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_slides_image_idx\` ON \`pages_blocks_home_hero_slides\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_home_hero_slides_locales\` (
  	\`pitch\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_home_hero_slides\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_home_hero_slides_locales_locale_parent_id_uniqu\` ON \`pages_blocks_home_hero_slides_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_slides_locales_parent_id_idx\` ON \`pages_blocks_home_hero_slides_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_home_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`pill_image_id\` integer,
  	\`polaroid_image_id\` integer,
  	\`order_link_type\` text DEFAULT 'reference',
  	\`order_link_new_tab\` integer,
  	\`order_link_reference_id\` integer,
  	\`order_link_url\` text,
  	\`autoplay\` numeric DEFAULT 7,
  	\`block_name\` text,
  	FOREIGN KEY (\`pill_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`polaroid_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`order_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_order_idx\` ON \`pages_blocks_home_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_parent_id_idx\` ON \`pages_blocks_home_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_path_idx\` ON \`pages_blocks_home_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_pill_image_idx\` ON \`pages_blocks_home_hero\` (\`pill_image_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_polaroid_polaroid_image_idx\` ON \`pages_blocks_home_hero\` (\`polaroid_image_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_order_link_order_link_reference_idx\` ON \`pages_blocks_home_hero\` (\`order_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_home_hero_locales\` (
  	\`line1\` text,
  	\`line2\` text,
  	\`accent\` text,
  	\`line3\` text,
  	\`body\` text,
  	\`polaroid_caption\` text,
  	\`stamp_label\` text,
  	\`stamp_value\` text,
  	\`order_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_home_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_home_hero_locales_locale_parent_id_unique\` ON \`pages_blocks_home_hero_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_home_hero_locales_parent_id_idx\` ON \`pages_blocks_home_hero_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_ribbons\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_ribbons_order_idx\` ON \`pages_blocks_ribbons\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_ribbons_parent_id_idx\` ON \`pages_blocks_ribbons\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_ribbons_path_idx\` ON \`pages_blocks_ribbons\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_menu_board\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`limit\` numeric DEFAULT 5,
  	\`menu_link_type\` text DEFAULT 'reference',
  	\`menu_link_new_tab\` integer,
  	\`menu_link_reference_id\` integer,
  	\`menu_link_url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`menu_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_board_order_idx\` ON \`pages_blocks_menu_board\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_board_parent_id_idx\` ON \`pages_blocks_menu_board\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_board_path_idx\` ON \`pages_blocks_menu_board\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_board_menu_link_menu_link_reference_idx\` ON \`pages_blocks_menu_board\` (\`menu_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_menu_board_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`sticker_label\` text,
  	\`menu_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_menu_board\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_menu_board_locales_locale_parent_id_unique\` ON \`pages_blocks_menu_board_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_board_locales_parent_id_idx\` ON \`pages_blocks_menu_board_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_plate_parade\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`source\` text DEFAULT 'featured',
  	\`limit\` numeric DEFAULT 6,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_plate_parade_order_idx\` ON \`pages_blocks_plate_parade\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_plate_parade_parent_id_idx\` ON \`pages_blocks_plate_parade\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_plate_parade_path_idx\` ON \`pages_blocks_plate_parade\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_plate_parade_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`drag_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_plate_parade\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_plate_parade_locales_locale_parent_id_unique\` ON \`pages_blocks_plate_parade_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_plate_parade_locales_parent_id_idx\` ON \`pages_blocks_plate_parade_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_coffee_orbit\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`note_link_type\` text DEFAULT 'reference',
  	\`note_link_new_tab\` integer,
  	\`note_link_reference_id\` integer,
  	\`note_link_url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`note_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_coffee_orbit_order_idx\` ON \`pages_blocks_coffee_orbit\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_coffee_orbit_parent_id_idx\` ON \`pages_blocks_coffee_orbit\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_coffee_orbit_path_idx\` ON \`pages_blocks_coffee_orbit\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_coffee_orbit_image_idx\` ON \`pages_blocks_coffee_orbit\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_coffee_orbit_note_link_note_link_reference_idx\` ON \`pages_blocks_coffee_orbit\` (\`note_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_coffee_orbit_locales\` (
  	\`heading_bold\` text,
  	\`heading_light\` text,
  	\`note_heading\` text,
  	\`note_link_label\` text,
  	\`seal_top\` text,
  	\`seal_middle\` text,
  	\`seal_bottom\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_coffee_orbit\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_coffee_orbit_locales_locale_parent_id_unique\` ON \`pages_blocks_coffee_orbit_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_coffee_orbit_locales_parent_id_idx\` ON \`pages_blocks_coffee_orbit_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_mural_story_callouts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_mural_story\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_mural_story_callouts_order_idx\` ON \`pages_blocks_mural_story_callouts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_mural_story_callouts_parent_id_idx\` ON \`pages_blocks_mural_story_callouts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_mural_story_callouts_image_idx\` ON \`pages_blocks_mural_story_callouts\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_mural_story_callouts_locales\` (
  	\`caption\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_mural_story_callouts\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_mural_story_callouts_locales_locale_parent_id_u\` ON \`pages_blocks_mural_story_callouts_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_mural_story_callouts_locales_parent_id_idx\` ON \`pages_blocks_mural_story_callouts_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_mural_story\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_mural_story_order_idx\` ON \`pages_blocks_mural_story\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_mural_story_parent_id_idx\` ON \`pages_blocks_mural_story\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_mural_story_path_idx\` ON \`pages_blocks_mural_story\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_mural_story_image_idx\` ON \`pages_blocks_mural_story\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_mural_story_link_link_reference_idx\` ON \`pages_blocks_mural_story\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_mural_story_locales\` (
  	\`heading_bold\` text,
  	\`heading_light\` text,
  	\`body\` text,
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_mural_story\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_mural_story_locales_locale_parent_id_unique\` ON \`pages_blocks_mural_story_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_mural_story_locales_parent_id_idx\` ON \`pages_blocks_mural_story_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gram_wall\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`handle\` text,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_gram_wall_order_idx\` ON \`pages_blocks_gram_wall\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gram_wall_parent_id_idx\` ON \`pages_blocks_gram_wall\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gram_wall_path_idx\` ON \`pages_blocks_gram_wall\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gram_wall_link_link_reference_idx\` ON \`pages_blocks_gram_wall\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gram_wall_locales\` (
  	\`subline\` text,
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_gram_wall\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_gram_wall_locales_locale_parent_id_unique\` ON \`pages_blocks_gram_wall_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gram_wall_locales_parent_id_idx\` ON \`pages_blocks_gram_wall_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_review_thread_ratings\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`score\` text,
  	\`platform\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_review_thread\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_review_thread_ratings_order_idx\` ON \`pages_blocks_review_thread_ratings\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_review_thread_ratings_parent_id_idx\` ON \`pages_blocks_review_thread_ratings\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_review_thread_reviews\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`author\` text,
  	\`source\` text,
  	\`tone\` text DEFAULT 'paper',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_review_thread\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_review_thread_reviews_order_idx\` ON \`pages_blocks_review_thread_reviews\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_review_thread_reviews_parent_id_idx\` ON \`pages_blocks_review_thread_reviews\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_review_thread_reviews_locales\` (
  	\`quote\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_review_thread_reviews\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_review_thread_reviews_locales_locale_parent_id_\` ON \`pages_blocks_review_thread_reviews_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_review_thread_reviews_locales_parent_id_idx\` ON \`pages_blocks_review_thread_reviews_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_review_thread\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_review_thread_order_idx\` ON \`pages_blocks_review_thread\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_review_thread_parent_id_idx\` ON \`pages_blocks_review_thread\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_review_thread_path_idx\` ON \`pages_blocks_review_thread\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_review_thread_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_review_thread\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_review_thread_locales_locale_parent_id_unique\` ON \`pages_blocks_review_thread_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_review_thread_locales_parent_id_idx\` ON \`pages_blocks_review_thread_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_visit_hours\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`map_image_id\` integer,
  	\`block_name\` text,
  	FOREIGN KEY (\`map_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_visit_hours_order_idx\` ON \`pages_blocks_visit_hours\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_visit_hours_parent_id_idx\` ON \`pages_blocks_visit_hours\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_visit_hours_path_idx\` ON \`pages_blocks_visit_hours\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_visit_hours_map_image_idx\` ON \`pages_blocks_visit_hours\` (\`map_image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_visit_hours_locales\` (
  	\`big_text\` text,
  	\`script\` text,
  	\`address\` text,
  	\`details\` text,
  	\`directions_label\` text,
  	\`street_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_visit_hours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_visit_hours_locales_locale_parent_id_unique\` ON \`pages_blocks_visit_hours_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_visit_hours_locales_parent_id_idx\` ON \`pages_blocks_visit_hours_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_sun_cta\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_sun_cta_order_idx\` ON \`pages_blocks_sun_cta\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_sun_cta_parent_id_idx\` ON \`pages_blocks_sun_cta\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_sun_cta_path_idx\` ON \`pages_blocks_sun_cta\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_sun_cta_link_link_reference_idx\` ON \`pages_blocks_sun_cta\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_sun_cta_locales\` (
  	\`side_text\` text,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`link_label\` text,
  	\`stamp_label\` text,
  	\`stamp_value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_sun_cta\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_sun_cta_locales_locale_parent_id_unique\` ON \`pages_blocks_sun_cta_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_sun_cta_locales_parent_id_idx\` ON \`pages_blocks_sun_cta_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_hero_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_links_order_idx\` ON \`pages_blocks_catering_hero_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_links_parent_id_idx\` ON \`pages_blocks_catering_hero_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_links_link_link_reference_idx\` ON \`pages_blocks_catering_hero_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_hero_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_hero_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_catering_hero_links_locales_locale_parent_id_un\` ON \`pages_blocks_catering_hero_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_links_locales_parent_id_idx\` ON \`pages_blocks_catering_hero_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_hero_facts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`icon\` text DEFAULT 'star',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_facts_order_idx\` ON \`pages_blocks_catering_hero_facts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_facts_parent_id_idx\` ON \`pages_blocks_catering_hero_facts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_hero_facts_locales\` (
  	\`value\` text,
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_hero_facts\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_catering_hero_facts_locales_locale_parent_id_un\` ON \`pages_blocks_catering_hero_facts_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_facts_locales_parent_id_idx\` ON \`pages_blocks_catering_hero_facts_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`photos_main_id\` integer,
  	\`photos_side_id\` integer,
  	\`photos_small_id\` integer,
  	\`block_name\` text,
  	FOREIGN KEY (\`photos_main_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photos_side_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photos_small_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_order_idx\` ON \`pages_blocks_catering_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_parent_id_idx\` ON \`pages_blocks_catering_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_path_idx\` ON \`pages_blocks_catering_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_photos_photos_main_idx\` ON \`pages_blocks_catering_hero\` (\`photos_main_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_photos_photos_side_idx\` ON \`pages_blocks_catering_hero\` (\`photos_side_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_photos_photos_small_idx\` ON \`pages_blocks_catering_hero\` (\`photos_small_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_hero_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`stamp_label\` text,
  	\`stamp_value\` text,
  	\`note\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_catering_hero_locales_locale_parent_id_unique\` ON \`pages_blocks_catering_hero_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_hero_locales_parent_id_idx\` ON \`pages_blocks_catering_hero_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_ribbon\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_ribbon_order_idx\` ON \`pages_blocks_catering_ribbon\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_ribbon_parent_id_idx\` ON \`pages_blocks_catering_ribbon\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_ribbon_path_idx\` ON \`pages_blocks_catering_ribbon\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_menu_categories_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_menu_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_menu_categories_items_order_idx\` ON \`pages_blocks_catering_menu_categories_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_menu_categories_items_parent_id_idx\` ON \`pages_blocks_catering_menu_categories_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_menu_categories_items_locales\` (
  	\`name\` text,
  	\`price\` text,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_menu_categories_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_catering_menu_categories_items_locales_locale_p\` ON \`pages_blocks_catering_menu_categories_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_menu_categories_items_locales_pare_idx\` ON \`pages_blocks_catering_menu_categories_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_menu_categories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_menu\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_menu_categories_order_idx\` ON \`pages_blocks_catering_menu_categories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_menu_categories_parent_id_idx\` ON \`pages_blocks_catering_menu_categories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_menu_categories_image_idx\` ON \`pages_blocks_catering_menu_categories\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_menu_categories_locales\` (
  	\`title\` text,
  	\`short_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_menu_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_catering_menu_categories_locales_locale_parent_\` ON \`pages_blocks_catering_menu_categories_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_menu_categories_locales_parent_id_idx\` ON \`pages_blocks_catering_menu_categories_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_menu\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_menu_order_idx\` ON \`pages_blocks_catering_menu\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_menu_parent_id_idx\` ON \`pages_blocks_catering_menu\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_menu_path_idx\` ON \`pages_blocks_catering_menu\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_menu_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`intro\` text,
  	\`note\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_menu\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_catering_menu_locales_locale_parent_id_unique\` ON \`pages_blocks_catering_menu_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_menu_locales_parent_id_idx\` ON \`pages_blocks_catering_menu_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_use_cases_cases\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`icon\` text DEFAULT 'star',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_use_cases\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_use_cases_cases_order_idx\` ON \`pages_blocks_catering_use_cases_cases\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_use_cases_cases_parent_id_idx\` ON \`pages_blocks_catering_use_cases_cases\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_use_cases_cases_locales\` (
  	\`title\` text,
  	\`body\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_use_cases_cases\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_catering_use_cases_cases_locales_locale_parent_\` ON \`pages_blocks_catering_use_cases_cases_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_use_cases_cases_locales_parent_id_idx\` ON \`pages_blocks_catering_use_cases_cases_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_use_cases\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_use_cases_order_idx\` ON \`pages_blocks_catering_use_cases\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_use_cases_parent_id_idx\` ON \`pages_blocks_catering_use_cases\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_use_cases_path_idx\` ON \`pages_blocks_catering_use_cases\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_use_cases_locales\` (
  	\`heading_bold\` text,
  	\`heading_light\` text,
  	\`script\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_use_cases\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_catering_use_cases_locales_locale_parent_id_uni\` ON \`pages_blocks_catering_use_cases_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_use_cases_locales_parent_id_idx\` ON \`pages_blocks_catering_use_cases_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_steps_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_steps\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_steps_steps_order_idx\` ON \`pages_blocks_catering_steps_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_steps_steps_parent_id_idx\` ON \`pages_blocks_catering_steps_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_steps_steps_locales\` (
  	\`title\` text,
  	\`body\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_steps_steps\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_catering_steps_steps_locales_locale_parent_id_u\` ON \`pages_blocks_catering_steps_steps_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_steps_steps_locales_parent_id_idx\` ON \`pages_blocks_catering_steps_steps_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_steps_order_idx\` ON \`pages_blocks_catering_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_steps_parent_id_idx\` ON \`pages_blocks_catering_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_steps_path_idx\` ON \`pages_blocks_catering_steps\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_steps_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_steps\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_catering_steps_locales_locale_parent_id_unique\` ON \`pages_blocks_catering_steps_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_steps_locales_parent_id_idx\` ON \`pages_blocks_catering_steps_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_quote_faqs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_quote\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_quote_faqs_order_idx\` ON \`pages_blocks_catering_quote_faqs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_quote_faqs_parent_id_idx\` ON \`pages_blocks_catering_quote_faqs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_quote_faqs_locales\` (
  	\`question\` text,
  	\`answer\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_quote_faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_catering_quote_faqs_locales_locale_parent_id_un\` ON \`pages_blocks_catering_quote_faqs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_quote_faqs_locales_parent_id_idx\` ON \`pages_blocks_catering_quote_faqs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_quote\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`phone\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_quote_order_idx\` ON \`pages_blocks_catering_quote\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_quote_parent_id_idx\` ON \`pages_blocks_catering_quote\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_quote_path_idx\` ON \`pages_blocks_catering_quote\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_catering_quote_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`call_label\` text,
  	\`call_prompt\` text,
  	\`pickup_label\` text,
  	\`pickup_address\` text,
  	\`form_title\` text,
  	\`submit_label\` text,
  	\`fine_print\` text,
  	\`success_heading\` text,
  	\`success_body\` text,
  	\`faq_heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_catering_quote\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_catering_quote_locales_locale_parent_id_unique\` ON \`pages_blocks_catering_quote_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_catering_quote_locales_parent_id_idx\` ON \`pages_blocks_catering_quote_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_hero_amounts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text,
  	\`selected\` integer,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_gift_card_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_hero_amounts_order_idx\` ON \`pages_blocks_gift_card_hero_amounts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_hero_amounts_parent_id_idx\` ON \`pages_blocks_gift_card_hero_amounts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`buy_link_type\` text DEFAULT 'reference',
  	\`buy_link_new_tab\` integer,
  	\`buy_link_reference_id\` integer,
  	\`buy_link_url\` text,
  	\`balance_link_type\` text DEFAULT 'reference',
  	\`balance_link_new_tab\` integer,
  	\`balance_link_reference_id\` integer,
  	\`balance_link_url\` text,
  	\`card_back_amount\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`buy_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`balance_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_hero_order_idx\` ON \`pages_blocks_gift_card_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_hero_parent_id_idx\` ON \`pages_blocks_gift_card_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_hero_path_idx\` ON \`pages_blocks_gift_card_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_hero_buy_link_buy_link_reference_idx\` ON \`pages_blocks_gift_card_hero\` (\`buy_link_reference_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_hero_balance_link_balance_link_re_idx\` ON \`pages_blocks_gift_card_hero\` (\`balance_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_hero_locales\` (
  	\`eyebrow\` text,
  	\`line1\` text,
  	\`line2\` text,
  	\`body\` text,
  	\`any_amount\` text,
  	\`buy_link_label\` text,
  	\`balance_link_label\` text,
  	\`card_label\` text,
  	\`card_address\` text,
  	\`tag_label\` text,
  	\`tag_value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_gift_card_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_gift_card_hero_locales_locale_parent_id_unique\` ON \`pages_blocks_gift_card_hero_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_hero_locales_parent_id_idx\` ON \`pages_blocks_gift_card_hero_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_steps_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`icon\` text DEFAULT 'card',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_gift_card_steps\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_steps_steps_order_idx\` ON \`pages_blocks_gift_card_steps_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_steps_steps_parent_id_idx\` ON \`pages_blocks_gift_card_steps_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_steps_steps_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_gift_card_steps_steps\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_gift_card_steps_steps_locales_locale_parent_id_\` ON \`pages_blocks_gift_card_steps_steps_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_steps_steps_locales_parent_id_idx\` ON \`pages_blocks_gift_card_steps_steps_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_steps_order_idx\` ON \`pages_blocks_gift_card_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_steps_parent_id_idx\` ON \`pages_blocks_gift_card_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_steps_path_idx\` ON \`pages_blocks_gift_card_steps\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_steps_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`note\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_gift_card_steps\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_gift_card_steps_locales_locale_parent_id_unique\` ON \`pages_blocks_gift_card_steps_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_steps_locales_parent_id_idx\` ON \`pages_blocks_gift_card_steps_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_panels_panels\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`tone\` text DEFAULT 'sunny',
  	\`icon\` text DEFAULT 'gift',
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_gift_card_panels\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_panels_panels_order_idx\` ON \`pages_blocks_gift_card_panels_panels\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_panels_panels_parent_id_idx\` ON \`pages_blocks_gift_card_panels_panels\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_panels_panels_link_link_reference_idx\` ON \`pages_blocks_gift_card_panels_panels\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_panels_panels_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`link_label\` text,
  	\`note\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_gift_card_panels_panels\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_gift_card_panels_panels_locales_locale_parent_i\` ON \`pages_blocks_gift_card_panels_panels_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_panels_panels_locales_parent_id_idx\` ON \`pages_blocks_gift_card_panels_panels_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_panels\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_panels_order_idx\` ON \`pages_blocks_gift_card_panels\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_panels_parent_id_idx\` ON \`pages_blocks_gift_card_panels\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_panels_path_idx\` ON \`pages_blocks_gift_card_panels\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_faq_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_gift_card_faq\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_faq_items_order_idx\` ON \`pages_blocks_gift_card_faq_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_faq_items_parent_id_idx\` ON \`pages_blocks_gift_card_faq_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_faq_items_locales\` (
  	\`question\` text,
  	\`answer\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_gift_card_faq_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_gift_card_faq_items_locales_locale_parent_id_un\` ON \`pages_blocks_gift_card_faq_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_faq_items_locales_parent_id_idx\` ON \`pages_blocks_gift_card_faq_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_faq\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_faq_order_idx\` ON \`pages_blocks_gift_card_faq\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_faq_parent_id_idx\` ON \`pages_blocks_gift_card_faq\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_faq_path_idx\` ON \`pages_blocks_gift_card_faq\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gift_card_faq_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_gift_card_faq\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_gift_card_faq_locales_locale_parent_id_unique\` ON \`pages_blocks_gift_card_faq_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gift_card_faq_locales_parent_id_idx\` ON \`pages_blocks_gift_card_faq_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_hero_polaroids\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`caption\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_about_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_hero_polaroids_order_idx\` ON \`pages_blocks_about_hero_polaroids\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_hero_polaroids_parent_id_idx\` ON \`pages_blocks_about_hero_polaroids\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_hero_polaroids_image_idx\` ON \`pages_blocks_about_hero_polaroids\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`stamp_top\` text,
  	\`stamp_value\` text,
  	\`stamp_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_hero_order_idx\` ON \`pages_blocks_about_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_hero_parent_id_idx\` ON \`pages_blocks_about_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_hero_path_idx\` ON \`pages_blocks_about_hero\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_belief_plates\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`name\` text,
  	\`tag\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_about_belief\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_belief_plates_order_idx\` ON \`pages_blocks_about_belief_plates\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_belief_plates_parent_id_idx\` ON \`pages_blocks_about_belief_plates\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_belief_plates_image_idx\` ON \`pages_blocks_about_belief_plates\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_belief\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`note\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_belief_order_idx\` ON \`pages_blocks_about_belief\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_belief_parent_id_idx\` ON \`pages_blocks_about_belief\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_belief_path_idx\` ON \`pages_blocks_about_belief\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_kitchen_pillars\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`icon\` text DEFAULT 'star',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_about_kitchen\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_kitchen_pillars_order_idx\` ON \`pages_blocks_about_kitchen_pillars\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_kitchen_pillars_parent_id_idx\` ON \`pages_blocks_about_kitchen_pillars\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_kitchen\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`photos_main_id\` integer,
  	\`photos_round_id\` integer,
  	\`photos_small_id\` integer,
  	\`stamp_top\` text,
  	\`stamp_value\` text,
  	\`stamp_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`photos_main_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photos_round_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photos_small_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_kitchen_order_idx\` ON \`pages_blocks_about_kitchen\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_kitchen_parent_id_idx\` ON \`pages_blocks_about_kitchen\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_kitchen_path_idx\` ON \`pages_blocks_about_kitchen\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_kitchen_photos_photos_main_idx\` ON \`pages_blocks_about_kitchen\` (\`photos_main_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_kitchen_photos_photos_round_idx\` ON \`pages_blocks_about_kitchen\` (\`photos_round_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_kitchen_photos_photos_small_idx\` ON \`pages_blocks_about_kitchen\` (\`photos_small_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_gallery_photos\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`caption\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_about_gallery\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_gallery_photos_order_idx\` ON \`pages_blocks_about_gallery_photos\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_gallery_photos_parent_id_idx\` ON \`pages_blocks_about_gallery_photos\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_gallery_photos_image_idx\` ON \`pages_blocks_about_gallery_photos\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`note\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_gallery_order_idx\` ON \`pages_blocks_about_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_gallery_parent_id_idx\` ON \`pages_blocks_about_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_gallery_path_idx\` ON \`pages_blocks_about_gallery\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_team_members\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`photo_id\` integer,
  	\`name\` text,
  	\`role\` text,
  	\`tone\` text DEFAULT 'blue',
  	\`note\` text,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_about_team\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_team_members_order_idx\` ON \`pages_blocks_about_team_members\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_team_members_parent_id_idx\` ON \`pages_blocks_about_team_members\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_team_members_photo_idx\` ON \`pages_blocks_about_team_members\` (\`photo_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_team\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`hiring_heading\` text,
  	\`hiring_body\` text,
  	\`hiring_enable_link\` integer,
  	\`hiring_link_type\` text DEFAULT 'reference',
  	\`hiring_link_new_tab\` integer,
  	\`hiring_link_reference_id\` integer,
  	\`hiring_link_url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`hiring_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_team_order_idx\` ON \`pages_blocks_about_team\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_team_parent_id_idx\` ON \`pages_blocks_about_team\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_team_path_idx\` ON \`pages_blocks_about_team\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_team_hiring_link_hiring_link_referenc_idx\` ON \`pages_blocks_about_team\` (\`hiring_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_team_locales\` (
  	\`hiring_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_about_team\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_about_team_locales_locale_parent_id_unique\` ON \`pages_blocks_about_team_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_team_locales_parent_id_idx\` ON \`pages_blocks_about_team_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_closing_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_about_closing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_closing_links_order_idx\` ON \`pages_blocks_about_closing_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_closing_links_parent_id_idx\` ON \`pages_blocks_about_closing_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_closing_links_link_link_reference_idx\` ON \`pages_blocks_about_closing_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_closing_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_about_closing_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_about_closing_links_locales_locale_parent_id_un\` ON \`pages_blocks_about_closing_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_closing_links_locales_parent_id_idx\` ON \`pages_blocks_about_closing_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_about_closing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`body\` text,
  	\`heading\` text,
  	\`note\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_closing_order_idx\` ON \`pages_blocks_about_closing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_closing_parent_id_idx\` ON \`pages_blocks_about_closing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_about_closing_path_idx\` ON \`pages_blocks_about_closing\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_contact_hero_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_contact_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_hero_links_order_idx\` ON \`pages_blocks_contact_hero_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_hero_links_parent_id_idx\` ON \`pages_blocks_contact_hero_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_hero_links_link_link_reference_idx\` ON \`pages_blocks_contact_hero_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_contact_hero_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_contact_hero_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_contact_hero_links_locales_locale_parent_id_uni\` ON \`pages_blocks_contact_hero_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_hero_links_locales_parent_id_idx\` ON \`pages_blocks_contact_hero_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_contact_hero_hours_rows\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`value\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_contact_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_hero_hours_rows_order_idx\` ON \`pages_blocks_contact_hero_hours_rows\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_hero_hours_rows_parent_id_idx\` ON \`pages_blocks_contact_hero_hours_rows\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_contact_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`show_call\` integer DEFAULT true,
  	\`hours_eyebrow\` text,
  	\`hours_value\` text,
  	\`photo_id\` integer,
  	\`caption\` text,
  	\`stamp_top\` text,
  	\`stamp_value\` text,
  	\`stamp_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_hero_order_idx\` ON \`pages_blocks_contact_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_hero_parent_id_idx\` ON \`pages_blocks_contact_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_hero_path_idx\` ON \`pages_blocks_contact_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_hero_photo_idx\` ON \`pages_blocks_contact_hero\` (\`photo_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_contact_form_details\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`icon\` text DEFAULT 'star',
  	\`label\` text,
  	\`value\` text,
  	\`description\` text,
  	\`url\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_contact_form\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_form_details_order_idx\` ON \`pages_blocks_contact_form_details\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_form_details_parent_id_idx\` ON \`pages_blocks_contact_form_details\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_contact_form\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`submit_label\` text,
  	\`note\` text,
  	\`success_heading\` text,
  	\`success_body\` text,
  	\`details_heading\` text,
  	\`callout_eyebrow\` text,
  	\`callout_text\` text,
  	\`callout_link_type\` text DEFAULT 'reference',
  	\`callout_link_new_tab\` integer,
  	\`callout_link_reference_id\` integer,
  	\`callout_link_url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`callout_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_form_order_idx\` ON \`pages_blocks_contact_form\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_form_parent_id_idx\` ON \`pages_blocks_contact_form\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_form_path_idx\` ON \`pages_blocks_contact_form\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_form_callout_link_callout_link_refe_idx\` ON \`pages_blocks_contact_form\` (\`callout_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_contact_form_locales\` (
  	\`callout_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_contact_form\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_contact_form_locales_locale_parent_id_unique\` ON \`pages_blocks_contact_form_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_form_locales_parent_id_idx\` ON \`pages_blocks_contact_form_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_contact_find_facts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`icon\` text DEFAULT 'star',
  	\`title\` text,
  	\`detail\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_contact_find\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_find_facts_order_idx\` ON \`pages_blocks_contact_find_facts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_find_facts_parent_id_idx\` ON \`pages_blocks_contact_find_facts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_contact_find\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`use_map_url\` integer DEFAULT true,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`main_photo_id\` integer,
  	\`side_photo_id\` integer,
  	\`stamp_top\` text,
  	\`stamp_value\` text,
  	\`stamp_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`main_photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`side_photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_find_order_idx\` ON \`pages_blocks_contact_find\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_find_parent_id_idx\` ON \`pages_blocks_contact_find\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_find_path_idx\` ON \`pages_blocks_contact_find\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_find_link_link_reference_idx\` ON \`pages_blocks_contact_find\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_find_main_photo_idx\` ON \`pages_blocks_contact_find\` (\`main_photo_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_find_side_photo_idx\` ON \`pages_blocks_contact_find\` (\`side_photo_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_contact_find_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_contact_find\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_contact_find_locales_locale_parent_id_unique\` ON \`pages_blocks_contact_find_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_find_locales_parent_id_idx\` ON \`pages_blocks_contact_find_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_order_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`eyebrow_short\` text,
  	\`line1\` text,
  	\`line2\` text,
  	\`body\` text,
  	\`toggle_pickup\` text,
  	\`toggle_delivery\` text,
  	\`menu_link_type\` text DEFAULT 'reference',
  	\`menu_link_new_tab\` integer,
  	\`menu_link_reference_id\` integer,
  	\`menu_link_url\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`menu_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_hero_order_idx\` ON \`pages_blocks_order_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_hero_parent_id_idx\` ON \`pages_blocks_order_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_hero_path_idx\` ON \`pages_blocks_order_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_hero_menu_link_menu_link_reference_idx\` ON \`pages_blocks_order_hero\` (\`menu_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_order_hero_locales\` (
  	\`menu_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_order_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_order_hero_locales_locale_parent_id_unique\` ON \`pages_blocks_order_hero_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_hero_locales_parent_id_idx\` ON \`pages_blocks_order_hero_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_order_choices_pickup_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_order_choices\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_choices_pickup_steps_order_idx\` ON \`pages_blocks_order_choices_pickup_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_choices_pickup_steps_parent_id_idx\` ON \`pages_blocks_order_choices_pickup_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_order_choices_delivery_apps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`app\` text DEFAULT 'doordash',
  	\`name\` text,
  	\`promo_code\` text,
  	\`description\` text,
  	\`url\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_order_choices\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_choices_delivery_apps_order_idx\` ON \`pages_blocks_order_choices_delivery_apps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_choices_delivery_apps_parent_id_idx\` ON \`pages_blocks_order_choices_delivery_apps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_order_choices\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`pickup_title\` text,
  	\`pickup_tag\` text,
  	\`pickup_body\` text,
  	\`pickup_link_type\` text DEFAULT 'reference',
  	\`pickup_link_new_tab\` integer,
  	\`pickup_link_reference_id\` integer,
  	\`pickup_link_url\` text,
  	\`pickup_note\` text,
  	\`delivery_title\` text,
  	\`delivery_tag\` text,
  	\`delivery_body\` text,
  	\`delivery_note\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`pickup_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_choices_order_idx\` ON \`pages_blocks_order_choices\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_choices_parent_id_idx\` ON \`pages_blocks_order_choices\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_choices_path_idx\` ON \`pages_blocks_order_choices\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_choices_pickup_link_pickup_link_refer_idx\` ON \`pages_blocks_order_choices\` (\`pickup_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_order_choices_locales\` (
  	\`pickup_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_order_choices\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_order_choices_locales_locale_parent_id_unique\` ON \`pages_blocks_order_choices_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_order_choices_locales_parent_id_idx\` ON \`pages_blocks_order_choices_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_menu_browser\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`opens_at\` text,
  	\`closes_at\` text,
  	\`hours_label\` text,
  	\`address\` text,
  	\`meta_short\` text,
  	\`search_placeholder\` text,
  	\`pickup_link_type\` text DEFAULT 'reference',
  	\`pickup_link_new_tab\` integer,
  	\`pickup_link_reference_id\` integer,
  	\`pickup_link_url\` text,
  	\`delivery_link_type\` text DEFAULT 'reference',
  	\`delivery_link_new_tab\` integer,
  	\`delivery_link_reference_id\` integer,
  	\`delivery_link_url\` text,
  	\`categories_label\` text,
  	\`show_sold_out\` integer DEFAULT true,
  	\`block_name\` text,
  	FOREIGN KEY (\`pickup_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`delivery_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_browser_order_idx\` ON \`pages_blocks_menu_browser\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_browser_parent_id_idx\` ON \`pages_blocks_menu_browser\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_browser_path_idx\` ON \`pages_blocks_menu_browser\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_browser_pickup_link_pickup_link_refere_idx\` ON \`pages_blocks_menu_browser\` (\`pickup_link_reference_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_browser_delivery_link_delivery_link_re_idx\` ON \`pages_blocks_menu_browser\` (\`delivery_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_menu_browser_locales\` (
  	\`pickup_link_label\` text,
  	\`delivery_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_menu_browser\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_menu_browser_locales_locale_parent_id_unique\` ON \`pages_blocks_menu_browser_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_browser_locales_parent_id_idx\` ON \`pages_blocks_menu_browser_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_hero_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_links_order_idx\` ON \`pages_blocks_hero_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_links_parent_id_idx\` ON \`pages_blocks_hero_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_links_link_link_reference_idx\` ON \`pages_blocks_hero_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_hero_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_hero_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_hero_links_locales_locale_parent_id_unique\` ON \`pages_blocks_hero_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_links_locales_parent_id_idx\` ON \`pages_blocks_hero_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`variant\` text DEFAULT 'split',
  	\`image_id\` integer,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_order_idx\` ON \`pages_blocks_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_parent_id_idx\` ON \`pages_blocks_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_path_idx\` ON \`pages_blocks_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_image_idx\` ON \`pages_blocks_hero\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_hero_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`subheading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_hero_locales_locale_parent_id_unique\` ON \`pages_blocks_hero_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_locales_parent_id_idx\` ON \`pages_blocks_hero_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_content\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`width\` text DEFAULT 'narrow',
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_content_order_idx\` ON \`pages_blocks_content\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_content_parent_id_idx\` ON \`pages_blocks_content\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_content_path_idx\` ON \`pages_blocks_content\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_content_locales\` (
  	\`body\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_content\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_content_locales_locale_parent_id_unique\` ON \`pages_blocks_content_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_content_locales_parent_id_idx\` ON \`pages_blocks_content_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_media_content_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_media_content\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_media_content_links_order_idx\` ON \`pages_blocks_media_content_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_media_content_links_parent_id_idx\` ON \`pages_blocks_media_content_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_media_content_links_link_link_reference_idx\` ON \`pages_blocks_media_content_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_media_content_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_media_content_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_media_content_links_locales_locale_parent_id_un\` ON \`pages_blocks_media_content_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_media_content_links_locales_parent_id_idx\` ON \`pages_blocks_media_content_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_media_content\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_position\` text DEFAULT 'left',
  	\`image_id\` integer,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_media_content_order_idx\` ON \`pages_blocks_media_content\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_media_content_parent_id_idx\` ON \`pages_blocks_media_content\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_media_content_path_idx\` ON \`pages_blocks_media_content\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_media_content_image_idx\` ON \`pages_blocks_media_content\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_media_content_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_media_content\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_media_content_locales_locale_parent_id_unique\` ON \`pages_blocks_media_content_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_media_content_locales_parent_id_idx\` ON \`pages_blocks_media_content_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_menu_highlights\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`source\` text DEFAULT 'featured',
  	\`category_id\` integer,
  	\`limit\` numeric DEFAULT 6,
  	\`show_menu_link\` integer DEFAULT true,
  	\`block_name\` text,
  	FOREIGN KEY (\`category_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_highlights_order_idx\` ON \`pages_blocks_menu_highlights\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_highlights_parent_id_idx\` ON \`pages_blocks_menu_highlights\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_highlights_path_idx\` ON \`pages_blocks_menu_highlights\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_highlights_category_idx\` ON \`pages_blocks_menu_highlights\` (\`category_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_menu_highlights_locales\` (
  	\`heading\` text,
  	\`intro\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_menu_highlights\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_menu_highlights_locales_locale_parent_id_unique\` ON \`pages_blocks_menu_highlights_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_menu_highlights_locales_parent_id_idx\` ON \`pages_blocks_menu_highlights_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_full_menu\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`show_sold_out\` integer DEFAULT true,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_full_menu_order_idx\` ON \`pages_blocks_full_menu\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_full_menu_parent_id_idx\` ON \`pages_blocks_full_menu\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_full_menu_path_idx\` ON \`pages_blocks_full_menu\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_full_menu_locales\` (
  	\`heading\` text,
  	\`intro\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_full_menu\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_full_menu_locales_locale_parent_id_unique\` ON \`pages_blocks_full_menu_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_full_menu_locales_parent_id_idx\` ON \`pages_blocks_full_menu_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_gallery_order_idx\` ON \`pages_blocks_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gallery_parent_id_idx\` ON \`pages_blocks_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gallery_path_idx\` ON \`pages_blocks_gallery\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_gallery_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_gallery\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_gallery_locales_locale_parent_id_unique\` ON \`pages_blocks_gallery_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_gallery_locales_parent_id_idx\` ON \`pages_blocks_gallery_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_testimonials_quotes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`author\` text,
  	\`source\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_testimonials\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_testimonials_quotes_order_idx\` ON \`pages_blocks_testimonials_quotes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_testimonials_quotes_parent_id_idx\` ON \`pages_blocks_testimonials_quotes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_testimonials_quotes_locales\` (
  	\`quote\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_testimonials_quotes\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_testimonials_quotes_locales_locale_parent_id_un\` ON \`pages_blocks_testimonials_quotes_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_testimonials_quotes_locales_parent_id_idx\` ON \`pages_blocks_testimonials_quotes_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_testimonials\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_testimonials_order_idx\` ON \`pages_blocks_testimonials\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_testimonials_parent_id_idx\` ON \`pages_blocks_testimonials\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_testimonials_path_idx\` ON \`pages_blocks_testimonials\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_testimonials_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_testimonials\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_testimonials_locales_locale_parent_id_unique\` ON \`pages_blocks_testimonials_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_testimonials_locales_parent_id_idx\` ON \`pages_blocks_testimonials_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_faq_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_faq\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_faq_items_order_idx\` ON \`pages_blocks_faq_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_faq_items_parent_id_idx\` ON \`pages_blocks_faq_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_faq_items_locales\` (
  	\`question\` text,
  	\`answer\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_faq_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_faq_items_locales_locale_parent_id_unique\` ON \`pages_blocks_faq_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_faq_items_locales_parent_id_idx\` ON \`pages_blocks_faq_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_faq\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_faq_order_idx\` ON \`pages_blocks_faq\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_faq_parent_id_idx\` ON \`pages_blocks_faq\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_faq_path_idx\` ON \`pages_blocks_faq\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_faq_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_faq\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_faq_locales_locale_parent_id_unique\` ON \`pages_blocks_faq_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_faq_locales_parent_id_idx\` ON \`pages_blocks_faq_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_visit_us\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_visit_us_order_idx\` ON \`pages_blocks_visit_us\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_visit_us_parent_id_idx\` ON \`pages_blocks_visit_us\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_visit_us_path_idx\` ON \`pages_blocks_visit_us\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_visit_us_locales\` (
  	\`heading\` text,
  	\`intro\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_visit_us\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_visit_us_locales_locale_parent_id_unique\` ON \`pages_blocks_visit_us_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_visit_us_locales_parent_id_idx\` ON \`pages_blocks_visit_us_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_cta_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_cta\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_cta_links_order_idx\` ON \`pages_blocks_cta_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_cta_links_parent_id_idx\` ON \`pages_blocks_cta_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_cta_links_link_link_reference_idx\` ON \`pages_blocks_cta_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_cta_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_cta_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_cta_links_locales_locale_parent_id_unique\` ON \`pages_blocks_cta_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_cta_links_locales_parent_id_idx\` ON \`pages_blocks_cta_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_cta\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_cta_order_idx\` ON \`pages_blocks_cta\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_cta_parent_id_idx\` ON \`pages_blocks_cta\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_cta_path_idx\` ON \`pages_blocks_cta\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_cta_locales\` (
  	\`heading\` text,
  	\`body\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_cta\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_blocks_cta_locales_locale_parent_id_unique\` ON \`pages_blocks_cta_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_cta_locales_parent_id_idx\` ON \`pages_blocks_cta_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`slug\` text,
  	\`published_at\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`_status\` text DEFAULT 'draft'
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_slug_idx\` ON \`pages\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`pages_updated_at_idx\` ON \`pages\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`pages_created_at_idx\` ON \`pages\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`pages__status_idx\` ON \`pages\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`pages_locales\` (
  	\`title\` text,
  	\`meta_title\` text,
  	\`meta_description\` text,
  	\`meta_image_id\` integer,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`meta_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_meta_meta_image_idx\` ON \`pages_locales\` (\`meta_image_id\`,\`_locale\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_locales_locale_parent_id_unique\` ON \`pages_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_locales_parent_id_idx\` ON \`pages_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	\`locale\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_texts_order_parent\` ON \`pages_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_texts_locale_parent\` ON \`pages_texts\` (\`locale\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`categories_id\` integer,
  	\`menu_items_id\` integer,
  	\`media_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`categories_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`menu_items_id\`) REFERENCES \`menu_items\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_rels_order_idx\` ON \`pages_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_parent_idx\` ON \`pages_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_path_idx\` ON \`pages_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_categories_id_idx\` ON \`pages_rels\` (\`categories_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_menu_items_id_idx\` ON \`pages_rels\` (\`menu_items_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_media_id_idx\` ON \`pages_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_hero_slides\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`photo_left_id\` integer,
  	\`photo_right_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`photo_left_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photo_right_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_landing_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_hero_slides_order_idx\` ON \`_pages_v_blocks_landing_hero_slides\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_hero_slides_parent_id_idx\` ON \`_pages_v_blocks_landing_hero_slides\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_hero_slides_photo_left_idx\` ON \`_pages_v_blocks_landing_hero_slides\` (\`photo_left_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_hero_slides_photo_right_idx\` ON \`_pages_v_blocks_landing_hero_slides\` (\`photo_right_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`autoplay\` numeric DEFAULT 6,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_hero_order_idx\` ON \`_pages_v_blocks_landing_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_hero_parent_id_idx\` ON \`_pages_v_blocks_landing_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_hero_path_idx\` ON \`_pages_v_blocks_landing_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_hero_link_link_reference_idx\` ON \`_pages_v_blocks_landing_hero\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_hero_locales\` (
  	\`eyebrow\` text,
  	\`headline\` text,
  	\`link_label\` text,
  	\`info\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_landing_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_landing_hero_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_landing_hero_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_hero_locales_parent_id_idx\` ON \`_pages_v_blocks_landing_hero_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_favorites_dishes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`menu_item_id\` integer,
  	\`image_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`menu_item_id\`) REFERENCES \`menu_items\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_landing_favorites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_favorites_dishes_order_idx\` ON \`_pages_v_blocks_landing_favorites_dishes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_favorites_dishes_parent_id_idx\` ON \`_pages_v_blocks_landing_favorites_dishes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_favorites_dishes_menu_item_idx\` ON \`_pages_v_blocks_landing_favorites_dishes\` (\`menu_item_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_favorites_dishes_image_idx\` ON \`_pages_v_blocks_landing_favorites_dishes\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_favorites_dishes_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`tag\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_landing_favorites_dishes\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_landing_favorites_dishes_locales_locale_pare\` ON \`_pages_v_blocks_landing_favorites_dishes_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_favorites_dishes_locales_parent__idx\` ON \`_pages_v_blocks_landing_favorites_dishes_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_favorites\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`menu_link_type\` text DEFAULT 'reference',
  	\`menu_link_new_tab\` integer,
  	\`menu_link_reference_id\` integer,
  	\`menu_link_url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`menu_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_favorites_order_idx\` ON \`_pages_v_blocks_landing_favorites\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_favorites_parent_id_idx\` ON \`_pages_v_blocks_landing_favorites\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_favorites_path_idx\` ON \`_pages_v_blocks_landing_favorites\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_favorites_menu_link_menu_link_re_idx\` ON \`_pages_v_blocks_landing_favorites\` (\`menu_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_favorites_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`menu_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_landing_favorites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_landing_favorites_locales_locale_parent_id_u\` ON \`_pages_v_blocks_landing_favorites_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_favorites_locales_parent_id_idx\` ON \`_pages_v_blocks_landing_favorites_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_social_photos\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`platform\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_landing_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_social_photos_order_idx\` ON \`_pages_v_blocks_landing_social_photos\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_social_photos_parent_id_idx\` ON \`_pages_v_blocks_landing_social_photos\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_social_photos_image_idx\` ON \`_pages_v_blocks_landing_social_photos\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_social_photos_locales\` (
  	\`stat\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_landing_social_photos\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_landing_social_photos_locales_locale_parent_\` ON \`_pages_v_blocks_landing_social_photos_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_social_photos_locales_parent_id_idx\` ON \`_pages_v_blocks_landing_social_photos_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_social\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`follow_platform\` text DEFAULT 'instagram',
  	\`follow_name\` text,
  	\`follow_handle\` text,
  	\`follow_link_type\` text DEFAULT 'reference',
  	\`follow_link_new_tab\` integer,
  	\`follow_link_reference_id\` integer,
  	\`follow_link_url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`follow_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_social_order_idx\` ON \`_pages_v_blocks_landing_social\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_social_parent_id_idx\` ON \`_pages_v_blocks_landing_social\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_social_path_idx\` ON \`_pages_v_blocks_landing_social\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_social_follow_link_follow_link_r_idx\` ON \`_pages_v_blocks_landing_social\` (\`follow_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_landing_social_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`follow_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_landing_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_landing_social_locales_locale_parent_id_uniq\` ON \`_pages_v_blocks_landing_social_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_landing_social_locales_parent_id_idx\` ON \`_pages_v_blocks_landing_social_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_home_hero_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	\`_uuid\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_home_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_links_order_idx\` ON \`_pages_v_blocks_home_hero_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_links_parent_id_idx\` ON \`_pages_v_blocks_home_hero_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_links_link_link_reference_idx\` ON \`_pages_v_blocks_home_hero_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_home_hero_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_home_hero_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_home_hero_links_locales_locale_parent_id_uni\` ON \`_pages_v_blocks_home_hero_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_links_locales_parent_id_idx\` ON \`_pages_v_blocks_home_hero_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_home_hero_slides\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`menu_item_id\` integer,
  	\`image_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`menu_item_id\`) REFERENCES \`menu_items\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_home_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_slides_order_idx\` ON \`_pages_v_blocks_home_hero_slides\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_slides_parent_id_idx\` ON \`_pages_v_blocks_home_hero_slides\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_slides_menu_item_idx\` ON \`_pages_v_blocks_home_hero_slides\` (\`menu_item_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_slides_image_idx\` ON \`_pages_v_blocks_home_hero_slides\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_home_hero_slides_locales\` (
  	\`pitch\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_home_hero_slides\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_home_hero_slides_locales_locale_parent_id_un\` ON \`_pages_v_blocks_home_hero_slides_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_slides_locales_parent_id_idx\` ON \`_pages_v_blocks_home_hero_slides_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_home_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`pill_image_id\` integer,
  	\`polaroid_image_id\` integer,
  	\`order_link_type\` text DEFAULT 'reference',
  	\`order_link_new_tab\` integer,
  	\`order_link_reference_id\` integer,
  	\`order_link_url\` text,
  	\`autoplay\` numeric DEFAULT 7,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`pill_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`polaroid_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`order_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_order_idx\` ON \`_pages_v_blocks_home_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_parent_id_idx\` ON \`_pages_v_blocks_home_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_path_idx\` ON \`_pages_v_blocks_home_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_pill_image_idx\` ON \`_pages_v_blocks_home_hero\` (\`pill_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_polaroid_polaroid_image_idx\` ON \`_pages_v_blocks_home_hero\` (\`polaroid_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_order_link_order_link_referenc_idx\` ON \`_pages_v_blocks_home_hero\` (\`order_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_home_hero_locales\` (
  	\`line1\` text,
  	\`line2\` text,
  	\`accent\` text,
  	\`line3\` text,
  	\`body\` text,
  	\`polaroid_caption\` text,
  	\`stamp_label\` text,
  	\`stamp_value\` text,
  	\`order_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_home_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_home_hero_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_home_hero_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_home_hero_locales_parent_id_idx\` ON \`_pages_v_blocks_home_hero_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_ribbons\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_ribbons_order_idx\` ON \`_pages_v_blocks_ribbons\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_ribbons_parent_id_idx\` ON \`_pages_v_blocks_ribbons\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_ribbons_path_idx\` ON \`_pages_v_blocks_ribbons\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_menu_board\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`limit\` numeric DEFAULT 5,
  	\`menu_link_type\` text DEFAULT 'reference',
  	\`menu_link_new_tab\` integer,
  	\`menu_link_reference_id\` integer,
  	\`menu_link_url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`menu_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_board_order_idx\` ON \`_pages_v_blocks_menu_board\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_board_parent_id_idx\` ON \`_pages_v_blocks_menu_board\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_board_path_idx\` ON \`_pages_v_blocks_menu_board\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_board_menu_link_menu_link_reference_idx\` ON \`_pages_v_blocks_menu_board\` (\`menu_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_menu_board_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`sticker_label\` text,
  	\`menu_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_menu_board\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_menu_board_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_menu_board_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_board_locales_parent_id_idx\` ON \`_pages_v_blocks_menu_board_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_plate_parade\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`source\` text DEFAULT 'featured',
  	\`limit\` numeric DEFAULT 6,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_plate_parade_order_idx\` ON \`_pages_v_blocks_plate_parade\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_plate_parade_parent_id_idx\` ON \`_pages_v_blocks_plate_parade\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_plate_parade_path_idx\` ON \`_pages_v_blocks_plate_parade\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_plate_parade_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`drag_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_plate_parade\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_plate_parade_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_plate_parade_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_plate_parade_locales_parent_id_idx\` ON \`_pages_v_blocks_plate_parade_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_coffee_orbit\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`note_link_type\` text DEFAULT 'reference',
  	\`note_link_new_tab\` integer,
  	\`note_link_reference_id\` integer,
  	\`note_link_url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`note_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_coffee_orbit_order_idx\` ON \`_pages_v_blocks_coffee_orbit\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_coffee_orbit_parent_id_idx\` ON \`_pages_v_blocks_coffee_orbit\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_coffee_orbit_path_idx\` ON \`_pages_v_blocks_coffee_orbit\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_coffee_orbit_image_idx\` ON \`_pages_v_blocks_coffee_orbit\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_coffee_orbit_note_link_note_link_referen_idx\` ON \`_pages_v_blocks_coffee_orbit\` (\`note_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_coffee_orbit_locales\` (
  	\`heading_bold\` text,
  	\`heading_light\` text,
  	\`note_heading\` text,
  	\`note_link_label\` text,
  	\`seal_top\` text,
  	\`seal_middle\` text,
  	\`seal_bottom\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_coffee_orbit\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_coffee_orbit_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_coffee_orbit_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_coffee_orbit_locales_parent_id_idx\` ON \`_pages_v_blocks_coffee_orbit_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_mural_story_callouts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_mural_story\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_mural_story_callouts_order_idx\` ON \`_pages_v_blocks_mural_story_callouts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_mural_story_callouts_parent_id_idx\` ON \`_pages_v_blocks_mural_story_callouts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_mural_story_callouts_image_idx\` ON \`_pages_v_blocks_mural_story_callouts\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_mural_story_callouts_locales\` (
  	\`caption\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_mural_story_callouts\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_mural_story_callouts_locales_locale_parent_i\` ON \`_pages_v_blocks_mural_story_callouts_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_mural_story_callouts_locales_parent_id_idx\` ON \`_pages_v_blocks_mural_story_callouts_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_mural_story\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_mural_story_order_idx\` ON \`_pages_v_blocks_mural_story\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_mural_story_parent_id_idx\` ON \`_pages_v_blocks_mural_story\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_mural_story_path_idx\` ON \`_pages_v_blocks_mural_story\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_mural_story_image_idx\` ON \`_pages_v_blocks_mural_story\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_mural_story_link_link_reference_idx\` ON \`_pages_v_blocks_mural_story\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_mural_story_locales\` (
  	\`heading_bold\` text,
  	\`heading_light\` text,
  	\`body\` text,
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_mural_story\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_mural_story_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_mural_story_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_mural_story_locales_parent_id_idx\` ON \`_pages_v_blocks_mural_story_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gram_wall\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`handle\` text,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gram_wall_order_idx\` ON \`_pages_v_blocks_gram_wall\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gram_wall_parent_id_idx\` ON \`_pages_v_blocks_gram_wall\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gram_wall_path_idx\` ON \`_pages_v_blocks_gram_wall\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gram_wall_link_link_reference_idx\` ON \`_pages_v_blocks_gram_wall\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gram_wall_locales\` (
  	\`subline\` text,
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_gram_wall\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_gram_wall_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_gram_wall_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gram_wall_locales_parent_id_idx\` ON \`_pages_v_blocks_gram_wall_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_review_thread_ratings\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`score\` text,
  	\`platform\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_review_thread\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_review_thread_ratings_order_idx\` ON \`_pages_v_blocks_review_thread_ratings\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_review_thread_ratings_parent_id_idx\` ON \`_pages_v_blocks_review_thread_ratings\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_review_thread_reviews\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`author\` text,
  	\`source\` text,
  	\`tone\` text DEFAULT 'paper',
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_review_thread\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_review_thread_reviews_order_idx\` ON \`_pages_v_blocks_review_thread_reviews\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_review_thread_reviews_parent_id_idx\` ON \`_pages_v_blocks_review_thread_reviews\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_review_thread_reviews_locales\` (
  	\`quote\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_review_thread_reviews\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_review_thread_reviews_locales_locale_parent_\` ON \`_pages_v_blocks_review_thread_reviews_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_review_thread_reviews_locales_parent_id_idx\` ON \`_pages_v_blocks_review_thread_reviews_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_review_thread\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_review_thread_order_idx\` ON \`_pages_v_blocks_review_thread\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_review_thread_parent_id_idx\` ON \`_pages_v_blocks_review_thread\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_review_thread_path_idx\` ON \`_pages_v_blocks_review_thread\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_review_thread_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_review_thread\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_review_thread_locales_locale_parent_id_uniqu\` ON \`_pages_v_blocks_review_thread_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_review_thread_locales_parent_id_idx\` ON \`_pages_v_blocks_review_thread_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_visit_hours\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`map_image_id\` integer,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`map_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_visit_hours_order_idx\` ON \`_pages_v_blocks_visit_hours\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_visit_hours_parent_id_idx\` ON \`_pages_v_blocks_visit_hours\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_visit_hours_path_idx\` ON \`_pages_v_blocks_visit_hours\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_visit_hours_map_image_idx\` ON \`_pages_v_blocks_visit_hours\` (\`map_image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_visit_hours_locales\` (
  	\`big_text\` text,
  	\`script\` text,
  	\`address\` text,
  	\`details\` text,
  	\`directions_label\` text,
  	\`street_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_visit_hours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_visit_hours_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_visit_hours_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_visit_hours_locales_parent_id_idx\` ON \`_pages_v_blocks_visit_hours_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_sun_cta\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_sun_cta_order_idx\` ON \`_pages_v_blocks_sun_cta\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_sun_cta_parent_id_idx\` ON \`_pages_v_blocks_sun_cta\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_sun_cta_path_idx\` ON \`_pages_v_blocks_sun_cta\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_sun_cta_link_link_reference_idx\` ON \`_pages_v_blocks_sun_cta\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_sun_cta_locales\` (
  	\`side_text\` text,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`link_label\` text,
  	\`stamp_label\` text,
  	\`stamp_value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_sun_cta\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_sun_cta_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_sun_cta_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_sun_cta_locales_parent_id_idx\` ON \`_pages_v_blocks_sun_cta_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_hero_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	\`_uuid\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_links_order_idx\` ON \`_pages_v_blocks_catering_hero_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_links_parent_id_idx\` ON \`_pages_v_blocks_catering_hero_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_links_link_link_reference_idx\` ON \`_pages_v_blocks_catering_hero_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_hero_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_hero_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_catering_hero_links_locales_locale_parent_id\` ON \`_pages_v_blocks_catering_hero_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_links_locales_parent_id_idx\` ON \`_pages_v_blocks_catering_hero_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_hero_facts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`icon\` text DEFAULT 'star',
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_facts_order_idx\` ON \`_pages_v_blocks_catering_hero_facts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_facts_parent_id_idx\` ON \`_pages_v_blocks_catering_hero_facts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_hero_facts_locales\` (
  	\`value\` text,
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_hero_facts\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_catering_hero_facts_locales_locale_parent_id\` ON \`_pages_v_blocks_catering_hero_facts_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_facts_locales_parent_id_idx\` ON \`_pages_v_blocks_catering_hero_facts_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`photos_main_id\` integer,
  	\`photos_side_id\` integer,
  	\`photos_small_id\` integer,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`photos_main_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photos_side_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photos_small_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_order_idx\` ON \`_pages_v_blocks_catering_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_parent_id_idx\` ON \`_pages_v_blocks_catering_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_path_idx\` ON \`_pages_v_blocks_catering_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_photos_photos_main_idx\` ON \`_pages_v_blocks_catering_hero\` (\`photos_main_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_photos_photos_side_idx\` ON \`_pages_v_blocks_catering_hero\` (\`photos_side_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_photos_photos_small_idx\` ON \`_pages_v_blocks_catering_hero\` (\`photos_small_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_hero_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`stamp_label\` text,
  	\`stamp_value\` text,
  	\`note\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_catering_hero_locales_locale_parent_id_uniqu\` ON \`_pages_v_blocks_catering_hero_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_hero_locales_parent_id_idx\` ON \`_pages_v_blocks_catering_hero_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_ribbon\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_ribbon_order_idx\` ON \`_pages_v_blocks_catering_ribbon\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_ribbon_parent_id_idx\` ON \`_pages_v_blocks_catering_ribbon\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_ribbon_path_idx\` ON \`_pages_v_blocks_catering_ribbon\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_menu_categories_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_menu_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_menu_categories_items_order_idx\` ON \`_pages_v_blocks_catering_menu_categories_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_menu_categories_items_parent_id_idx\` ON \`_pages_v_blocks_catering_menu_categories_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_menu_categories_items_locales\` (
  	\`name\` text,
  	\`price\` text,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_menu_categories_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_catering_menu_categories_items_locales_local\` ON \`_pages_v_blocks_catering_menu_categories_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_menu_categories_items_locales_p_idx\` ON \`_pages_v_blocks_catering_menu_categories_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_menu_categories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_menu\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_menu_categories_order_idx\` ON \`_pages_v_blocks_catering_menu_categories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_menu_categories_parent_id_idx\` ON \`_pages_v_blocks_catering_menu_categories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_menu_categories_image_idx\` ON \`_pages_v_blocks_catering_menu_categories\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_menu_categories_locales\` (
  	\`title\` text,
  	\`short_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_menu_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_catering_menu_categories_locales_locale_pare\` ON \`_pages_v_blocks_catering_menu_categories_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_menu_categories_locales_parent__idx\` ON \`_pages_v_blocks_catering_menu_categories_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_menu\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_menu_order_idx\` ON \`_pages_v_blocks_catering_menu\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_menu_parent_id_idx\` ON \`_pages_v_blocks_catering_menu\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_menu_path_idx\` ON \`_pages_v_blocks_catering_menu\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_menu_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`intro\` text,
  	\`note\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_menu\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_catering_menu_locales_locale_parent_id_uniqu\` ON \`_pages_v_blocks_catering_menu_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_menu_locales_parent_id_idx\` ON \`_pages_v_blocks_catering_menu_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_use_cases_cases\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`icon\` text DEFAULT 'star',
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_use_cases\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_use_cases_cases_order_idx\` ON \`_pages_v_blocks_catering_use_cases_cases\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_use_cases_cases_parent_id_idx\` ON \`_pages_v_blocks_catering_use_cases_cases\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_use_cases_cases_locales\` (
  	\`title\` text,
  	\`body\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_use_cases_cases\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_catering_use_cases_cases_locales_locale_pare\` ON \`_pages_v_blocks_catering_use_cases_cases_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_use_cases_cases_locales_parent__idx\` ON \`_pages_v_blocks_catering_use_cases_cases_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_use_cases\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_use_cases_order_idx\` ON \`_pages_v_blocks_catering_use_cases\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_use_cases_parent_id_idx\` ON \`_pages_v_blocks_catering_use_cases\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_use_cases_path_idx\` ON \`_pages_v_blocks_catering_use_cases\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_use_cases_locales\` (
  	\`heading_bold\` text,
  	\`heading_light\` text,
  	\`script\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_use_cases\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_catering_use_cases_locales_locale_parent_id_\` ON \`_pages_v_blocks_catering_use_cases_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_use_cases_locales_parent_id_idx\` ON \`_pages_v_blocks_catering_use_cases_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_steps_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_steps\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_steps_steps_order_idx\` ON \`_pages_v_blocks_catering_steps_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_steps_steps_parent_id_idx\` ON \`_pages_v_blocks_catering_steps_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_steps_steps_locales\` (
  	\`title\` text,
  	\`body\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_steps_steps\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_catering_steps_steps_locales_locale_parent_i\` ON \`_pages_v_blocks_catering_steps_steps_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_steps_steps_locales_parent_id_idx\` ON \`_pages_v_blocks_catering_steps_steps_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_steps_order_idx\` ON \`_pages_v_blocks_catering_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_steps_parent_id_idx\` ON \`_pages_v_blocks_catering_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_steps_path_idx\` ON \`_pages_v_blocks_catering_steps\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_steps_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_steps\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_catering_steps_locales_locale_parent_id_uniq\` ON \`_pages_v_blocks_catering_steps_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_steps_locales_parent_id_idx\` ON \`_pages_v_blocks_catering_steps_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_quote_faqs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_quote\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_quote_faqs_order_idx\` ON \`_pages_v_blocks_catering_quote_faqs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_quote_faqs_parent_id_idx\` ON \`_pages_v_blocks_catering_quote_faqs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_quote_faqs_locales\` (
  	\`question\` text,
  	\`answer\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_quote_faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_catering_quote_faqs_locales_locale_parent_id\` ON \`_pages_v_blocks_catering_quote_faqs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_quote_faqs_locales_parent_id_idx\` ON \`_pages_v_blocks_catering_quote_faqs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_quote\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`phone\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_quote_order_idx\` ON \`_pages_v_blocks_catering_quote\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_quote_parent_id_idx\` ON \`_pages_v_blocks_catering_quote\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_quote_path_idx\` ON \`_pages_v_blocks_catering_quote\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_catering_quote_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`call_label\` text,
  	\`call_prompt\` text,
  	\`pickup_label\` text,
  	\`pickup_address\` text,
  	\`form_title\` text,
  	\`submit_label\` text,
  	\`fine_print\` text,
  	\`success_heading\` text,
  	\`success_body\` text,
  	\`faq_heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_catering_quote\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_catering_quote_locales_locale_parent_id_uniq\` ON \`_pages_v_blocks_catering_quote_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_catering_quote_locales_parent_id_idx\` ON \`_pages_v_blocks_catering_quote_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_hero_amounts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`value\` text,
  	\`selected\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_gift_card_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_hero_amounts_order_idx\` ON \`_pages_v_blocks_gift_card_hero_amounts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_hero_amounts_parent_id_idx\` ON \`_pages_v_blocks_gift_card_hero_amounts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`buy_link_type\` text DEFAULT 'reference',
  	\`buy_link_new_tab\` integer,
  	\`buy_link_reference_id\` integer,
  	\`buy_link_url\` text,
  	\`balance_link_type\` text DEFAULT 'reference',
  	\`balance_link_new_tab\` integer,
  	\`balance_link_reference_id\` integer,
  	\`balance_link_url\` text,
  	\`card_back_amount\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`buy_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`balance_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_hero_order_idx\` ON \`_pages_v_blocks_gift_card_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_hero_parent_id_idx\` ON \`_pages_v_blocks_gift_card_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_hero_path_idx\` ON \`_pages_v_blocks_gift_card_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_hero_buy_link_buy_link_referen_idx\` ON \`_pages_v_blocks_gift_card_hero\` (\`buy_link_reference_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_hero_balance_link_balance_link_idx\` ON \`_pages_v_blocks_gift_card_hero\` (\`balance_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_hero_locales\` (
  	\`eyebrow\` text,
  	\`line1\` text,
  	\`line2\` text,
  	\`body\` text,
  	\`any_amount\` text,
  	\`buy_link_label\` text,
  	\`balance_link_label\` text,
  	\`card_label\` text,
  	\`card_address\` text,
  	\`tag_label\` text,
  	\`tag_value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_gift_card_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_gift_card_hero_locales_locale_parent_id_uniq\` ON \`_pages_v_blocks_gift_card_hero_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_hero_locales_parent_id_idx\` ON \`_pages_v_blocks_gift_card_hero_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_steps_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`icon\` text DEFAULT 'card',
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_gift_card_steps\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_steps_steps_order_idx\` ON \`_pages_v_blocks_gift_card_steps_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_steps_steps_parent_id_idx\` ON \`_pages_v_blocks_gift_card_steps_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_steps_steps_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_gift_card_steps_steps\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_gift_card_steps_steps_locales_locale_parent_\` ON \`_pages_v_blocks_gift_card_steps_steps_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_steps_steps_locales_parent_id_idx\` ON \`_pages_v_blocks_gift_card_steps_steps_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_steps_order_idx\` ON \`_pages_v_blocks_gift_card_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_steps_parent_id_idx\` ON \`_pages_v_blocks_gift_card_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_steps_path_idx\` ON \`_pages_v_blocks_gift_card_steps\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_steps_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`note\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_gift_card_steps\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_gift_card_steps_locales_locale_parent_id_uni\` ON \`_pages_v_blocks_gift_card_steps_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_steps_locales_parent_id_idx\` ON \`_pages_v_blocks_gift_card_steps_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_panels_panels\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`tone\` text DEFAULT 'sunny',
  	\`icon\` text DEFAULT 'gift',
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_gift_card_panels\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_panels_panels_order_idx\` ON \`_pages_v_blocks_gift_card_panels_panels\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_panels_panels_parent_id_idx\` ON \`_pages_v_blocks_gift_card_panels_panels\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_panels_panels_link_link_refere_idx\` ON \`_pages_v_blocks_gift_card_panels_panels\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_panels_panels_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`link_label\` text,
  	\`note\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_gift_card_panels_panels\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_gift_card_panels_panels_locales_locale_paren\` ON \`_pages_v_blocks_gift_card_panels_panels_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_panels_panels_locales_parent_i_idx\` ON \`_pages_v_blocks_gift_card_panels_panels_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_panels\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_panels_order_idx\` ON \`_pages_v_blocks_gift_card_panels\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_panels_parent_id_idx\` ON \`_pages_v_blocks_gift_card_panels\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_panels_path_idx\` ON \`_pages_v_blocks_gift_card_panels\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_faq_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_gift_card_faq\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_faq_items_order_idx\` ON \`_pages_v_blocks_gift_card_faq_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_faq_items_parent_id_idx\` ON \`_pages_v_blocks_gift_card_faq_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_faq_items_locales\` (
  	\`question\` text,
  	\`answer\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_gift_card_faq_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_gift_card_faq_items_locales_locale_parent_id\` ON \`_pages_v_blocks_gift_card_faq_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_faq_items_locales_parent_id_idx\` ON \`_pages_v_blocks_gift_card_faq_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_faq\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_faq_order_idx\` ON \`_pages_v_blocks_gift_card_faq\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_faq_parent_id_idx\` ON \`_pages_v_blocks_gift_card_faq\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_faq_path_idx\` ON \`_pages_v_blocks_gift_card_faq\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gift_card_faq_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_gift_card_faq\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_gift_card_faq_locales_locale_parent_id_uniqu\` ON \`_pages_v_blocks_gift_card_faq_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gift_card_faq_locales_parent_id_idx\` ON \`_pages_v_blocks_gift_card_faq_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_hero_polaroids\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`caption\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_about_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_hero_polaroids_order_idx\` ON \`_pages_v_blocks_about_hero_polaroids\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_hero_polaroids_parent_id_idx\` ON \`_pages_v_blocks_about_hero_polaroids\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_hero_polaroids_image_idx\` ON \`_pages_v_blocks_about_hero_polaroids\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`stamp_top\` text,
  	\`stamp_value\` text,
  	\`stamp_bottom\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_hero_order_idx\` ON \`_pages_v_blocks_about_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_hero_parent_id_idx\` ON \`_pages_v_blocks_about_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_hero_path_idx\` ON \`_pages_v_blocks_about_hero\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_belief_plates\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`name\` text,
  	\`tag\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_about_belief\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_belief_plates_order_idx\` ON \`_pages_v_blocks_about_belief_plates\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_belief_plates_parent_id_idx\` ON \`_pages_v_blocks_about_belief_plates\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_belief_plates_image_idx\` ON \`_pages_v_blocks_about_belief_plates\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_belief\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`note\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_belief_order_idx\` ON \`_pages_v_blocks_about_belief\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_belief_parent_id_idx\` ON \`_pages_v_blocks_about_belief\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_belief_path_idx\` ON \`_pages_v_blocks_about_belief\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_kitchen_pillars\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`icon\` text DEFAULT 'star',
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_about_kitchen\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_kitchen_pillars_order_idx\` ON \`_pages_v_blocks_about_kitchen_pillars\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_kitchen_pillars_parent_id_idx\` ON \`_pages_v_blocks_about_kitchen_pillars\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_kitchen\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`photos_main_id\` integer,
  	\`photos_round_id\` integer,
  	\`photos_small_id\` integer,
  	\`stamp_top\` text,
  	\`stamp_value\` text,
  	\`stamp_bottom\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`photos_main_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photos_round_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photos_small_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_kitchen_order_idx\` ON \`_pages_v_blocks_about_kitchen\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_kitchen_parent_id_idx\` ON \`_pages_v_blocks_about_kitchen\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_kitchen_path_idx\` ON \`_pages_v_blocks_about_kitchen\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_kitchen_photos_photos_main_idx\` ON \`_pages_v_blocks_about_kitchen\` (\`photos_main_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_kitchen_photos_photos_round_idx\` ON \`_pages_v_blocks_about_kitchen\` (\`photos_round_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_kitchen_photos_photos_small_idx\` ON \`_pages_v_blocks_about_kitchen\` (\`photos_small_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_gallery_photos\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`caption\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_about_gallery\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_gallery_photos_order_idx\` ON \`_pages_v_blocks_about_gallery_photos\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_gallery_photos_parent_id_idx\` ON \`_pages_v_blocks_about_gallery_photos\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_gallery_photos_image_idx\` ON \`_pages_v_blocks_about_gallery_photos\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`note\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_gallery_order_idx\` ON \`_pages_v_blocks_about_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_gallery_parent_id_idx\` ON \`_pages_v_blocks_about_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_gallery_path_idx\` ON \`_pages_v_blocks_about_gallery\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_team_members\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`photo_id\` integer,
  	\`name\` text,
  	\`role\` text,
  	\`tone\` text DEFAULT 'blue',
  	\`note\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_about_team\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_team_members_order_idx\` ON \`_pages_v_blocks_about_team_members\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_team_members_parent_id_idx\` ON \`_pages_v_blocks_about_team_members\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_team_members_photo_idx\` ON \`_pages_v_blocks_about_team_members\` (\`photo_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_team\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`hiring_heading\` text,
  	\`hiring_body\` text,
  	\`hiring_enable_link\` integer,
  	\`hiring_link_type\` text DEFAULT 'reference',
  	\`hiring_link_new_tab\` integer,
  	\`hiring_link_reference_id\` integer,
  	\`hiring_link_url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`hiring_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_team_order_idx\` ON \`_pages_v_blocks_about_team\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_team_parent_id_idx\` ON \`_pages_v_blocks_about_team\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_team_path_idx\` ON \`_pages_v_blocks_about_team\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_team_hiring_link_hiring_link_refer_idx\` ON \`_pages_v_blocks_about_team\` (\`hiring_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_team_locales\` (
  	\`hiring_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_about_team\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_about_team_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_about_team_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_team_locales_parent_id_idx\` ON \`_pages_v_blocks_about_team_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_closing_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	\`_uuid\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_about_closing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_closing_links_order_idx\` ON \`_pages_v_blocks_about_closing_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_closing_links_parent_id_idx\` ON \`_pages_v_blocks_about_closing_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_closing_links_link_link_reference_idx\` ON \`_pages_v_blocks_about_closing_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_closing_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_about_closing_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_about_closing_links_locales_locale_parent_id\` ON \`_pages_v_blocks_about_closing_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_closing_links_locales_parent_id_idx\` ON \`_pages_v_blocks_about_closing_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_about_closing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`body\` text,
  	\`heading\` text,
  	\`note\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_closing_order_idx\` ON \`_pages_v_blocks_about_closing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_closing_parent_id_idx\` ON \`_pages_v_blocks_about_closing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_about_closing_path_idx\` ON \`_pages_v_blocks_about_closing\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_contact_hero_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	\`_uuid\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_contact_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_hero_links_order_idx\` ON \`_pages_v_blocks_contact_hero_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_hero_links_parent_id_idx\` ON \`_pages_v_blocks_contact_hero_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_hero_links_link_link_reference_idx\` ON \`_pages_v_blocks_contact_hero_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_contact_hero_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_contact_hero_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_contact_hero_links_locales_locale_parent_id_\` ON \`_pages_v_blocks_contact_hero_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_hero_links_locales_parent_id_idx\` ON \`_pages_v_blocks_contact_hero_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_contact_hero_hours_rows\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`value\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_contact_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_hero_hours_rows_order_idx\` ON \`_pages_v_blocks_contact_hero_hours_rows\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_hero_hours_rows_parent_id_idx\` ON \`_pages_v_blocks_contact_hero_hours_rows\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_contact_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`show_call\` integer DEFAULT true,
  	\`hours_eyebrow\` text,
  	\`hours_value\` text,
  	\`photo_id\` integer,
  	\`caption\` text,
  	\`stamp_top\` text,
  	\`stamp_value\` text,
  	\`stamp_bottom\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_hero_order_idx\` ON \`_pages_v_blocks_contact_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_hero_parent_id_idx\` ON \`_pages_v_blocks_contact_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_hero_path_idx\` ON \`_pages_v_blocks_contact_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_hero_photo_idx\` ON \`_pages_v_blocks_contact_hero\` (\`photo_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_contact_form_details\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`icon\` text DEFAULT 'star',
  	\`label\` text,
  	\`value\` text,
  	\`description\` text,
  	\`url\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_contact_form\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_form_details_order_idx\` ON \`_pages_v_blocks_contact_form_details\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_form_details_parent_id_idx\` ON \`_pages_v_blocks_contact_form_details\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_contact_form\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`submit_label\` text,
  	\`note\` text,
  	\`success_heading\` text,
  	\`success_body\` text,
  	\`details_heading\` text,
  	\`callout_eyebrow\` text,
  	\`callout_text\` text,
  	\`callout_link_type\` text DEFAULT 'reference',
  	\`callout_link_new_tab\` integer,
  	\`callout_link_reference_id\` integer,
  	\`callout_link_url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`callout_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_form_order_idx\` ON \`_pages_v_blocks_contact_form\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_form_parent_id_idx\` ON \`_pages_v_blocks_contact_form\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_form_path_idx\` ON \`_pages_v_blocks_contact_form\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_form_callout_link_callout_link_r_idx\` ON \`_pages_v_blocks_contact_form\` (\`callout_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_contact_form_locales\` (
  	\`callout_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_contact_form\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_contact_form_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_contact_form_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_form_locales_parent_id_idx\` ON \`_pages_v_blocks_contact_form_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_contact_find_facts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`icon\` text DEFAULT 'star',
  	\`title\` text,
  	\`detail\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_contact_find\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_find_facts_order_idx\` ON \`_pages_v_blocks_contact_find_facts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_find_facts_parent_id_idx\` ON \`_pages_v_blocks_contact_find_facts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_contact_find\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`use_map_url\` integer DEFAULT true,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`main_photo_id\` integer,
  	\`side_photo_id\` integer,
  	\`stamp_top\` text,
  	\`stamp_value\` text,
  	\`stamp_bottom\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`main_photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`side_photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_find_order_idx\` ON \`_pages_v_blocks_contact_find\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_find_parent_id_idx\` ON \`_pages_v_blocks_contact_find\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_find_path_idx\` ON \`_pages_v_blocks_contact_find\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_find_link_link_reference_idx\` ON \`_pages_v_blocks_contact_find\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_find_main_photo_idx\` ON \`_pages_v_blocks_contact_find\` (\`main_photo_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_find_side_photo_idx\` ON \`_pages_v_blocks_contact_find\` (\`side_photo_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_contact_find_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_contact_find\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_contact_find_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_contact_find_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_find_locales_parent_id_idx\` ON \`_pages_v_blocks_contact_find_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_order_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`eyebrow_short\` text,
  	\`line1\` text,
  	\`line2\` text,
  	\`body\` text,
  	\`toggle_pickup\` text,
  	\`toggle_delivery\` text,
  	\`menu_link_type\` text DEFAULT 'reference',
  	\`menu_link_new_tab\` integer,
  	\`menu_link_reference_id\` integer,
  	\`menu_link_url\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`menu_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_hero_order_idx\` ON \`_pages_v_blocks_order_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_hero_parent_id_idx\` ON \`_pages_v_blocks_order_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_hero_path_idx\` ON \`_pages_v_blocks_order_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_hero_menu_link_menu_link_reference_idx\` ON \`_pages_v_blocks_order_hero\` (\`menu_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_order_hero_locales\` (
  	\`menu_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_order_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_order_hero_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_order_hero_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_hero_locales_parent_id_idx\` ON \`_pages_v_blocks_order_hero_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_order_choices_pickup_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_order_choices\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_choices_pickup_steps_order_idx\` ON \`_pages_v_blocks_order_choices_pickup_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_choices_pickup_steps_parent_id_idx\` ON \`_pages_v_blocks_order_choices_pickup_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_order_choices_delivery_apps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`app\` text DEFAULT 'doordash',
  	\`name\` text,
  	\`promo_code\` text,
  	\`description\` text,
  	\`url\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_order_choices\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_choices_delivery_apps_order_idx\` ON \`_pages_v_blocks_order_choices_delivery_apps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_choices_delivery_apps_parent_id_idx\` ON \`_pages_v_blocks_order_choices_delivery_apps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_order_choices\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`pickup_title\` text,
  	\`pickup_tag\` text,
  	\`pickup_body\` text,
  	\`pickup_link_type\` text DEFAULT 'reference',
  	\`pickup_link_new_tab\` integer,
  	\`pickup_link_reference_id\` integer,
  	\`pickup_link_url\` text,
  	\`pickup_note\` text,
  	\`delivery_title\` text,
  	\`delivery_tag\` text,
  	\`delivery_body\` text,
  	\`delivery_note\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`pickup_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_choices_order_idx\` ON \`_pages_v_blocks_order_choices\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_choices_parent_id_idx\` ON \`_pages_v_blocks_order_choices\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_choices_path_idx\` ON \`_pages_v_blocks_order_choices\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_choices_pickup_link_pickup_link_re_idx\` ON \`_pages_v_blocks_order_choices\` (\`pickup_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_order_choices_locales\` (
  	\`pickup_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_order_choices\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_order_choices_locales_locale_parent_id_uniqu\` ON \`_pages_v_blocks_order_choices_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_order_choices_locales_parent_id_idx\` ON \`_pages_v_blocks_order_choices_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_menu_browser\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`opens_at\` text,
  	\`closes_at\` text,
  	\`hours_label\` text,
  	\`address\` text,
  	\`meta_short\` text,
  	\`search_placeholder\` text,
  	\`pickup_link_type\` text DEFAULT 'reference',
  	\`pickup_link_new_tab\` integer,
  	\`pickup_link_reference_id\` integer,
  	\`pickup_link_url\` text,
  	\`delivery_link_type\` text DEFAULT 'reference',
  	\`delivery_link_new_tab\` integer,
  	\`delivery_link_reference_id\` integer,
  	\`delivery_link_url\` text,
  	\`categories_label\` text,
  	\`show_sold_out\` integer DEFAULT true,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`pickup_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`delivery_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_browser_order_idx\` ON \`_pages_v_blocks_menu_browser\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_browser_parent_id_idx\` ON \`_pages_v_blocks_menu_browser\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_browser_path_idx\` ON \`_pages_v_blocks_menu_browser\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_browser_pickup_link_pickup_link_ref_idx\` ON \`_pages_v_blocks_menu_browser\` (\`pickup_link_reference_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_browser_delivery_link_delivery_link_idx\` ON \`_pages_v_blocks_menu_browser\` (\`delivery_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_menu_browser_locales\` (
  	\`pickup_link_label\` text,
  	\`delivery_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_menu_browser\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_menu_browser_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_menu_browser_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_browser_locales_parent_id_idx\` ON \`_pages_v_blocks_menu_browser_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_hero_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	\`_uuid\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_links_order_idx\` ON \`_pages_v_blocks_hero_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_links_parent_id_idx\` ON \`_pages_v_blocks_hero_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_links_link_link_reference_idx\` ON \`_pages_v_blocks_hero_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_hero_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_hero_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_hero_links_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_hero_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_links_locales_parent_id_idx\` ON \`_pages_v_blocks_hero_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`variant\` text DEFAULT 'split',
  	\`image_id\` integer,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_order_idx\` ON \`_pages_v_blocks_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_parent_id_idx\` ON \`_pages_v_blocks_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_path_idx\` ON \`_pages_v_blocks_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_image_idx\` ON \`_pages_v_blocks_hero\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_hero_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`subheading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_hero\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_hero_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_hero_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_locales_parent_id_idx\` ON \`_pages_v_blocks_hero_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_content\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`width\` text DEFAULT 'narrow',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_content_order_idx\` ON \`_pages_v_blocks_content\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_content_parent_id_idx\` ON \`_pages_v_blocks_content\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_content_path_idx\` ON \`_pages_v_blocks_content\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_content_locales\` (
  	\`body\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_content\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_content_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_content_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_content_locales_parent_id_idx\` ON \`_pages_v_blocks_content_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_media_content_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	\`_uuid\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_media_content\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_media_content_links_order_idx\` ON \`_pages_v_blocks_media_content_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_media_content_links_parent_id_idx\` ON \`_pages_v_blocks_media_content_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_media_content_links_link_link_reference_idx\` ON \`_pages_v_blocks_media_content_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_media_content_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_media_content_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_media_content_links_locales_locale_parent_id\` ON \`_pages_v_blocks_media_content_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_media_content_links_locales_parent_id_idx\` ON \`_pages_v_blocks_media_content_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_media_content\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_position\` text DEFAULT 'left',
  	\`image_id\` integer,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_media_content_order_idx\` ON \`_pages_v_blocks_media_content\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_media_content_parent_id_idx\` ON \`_pages_v_blocks_media_content\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_media_content_path_idx\` ON \`_pages_v_blocks_media_content\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_media_content_image_idx\` ON \`_pages_v_blocks_media_content\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_media_content_locales\` (
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`body\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_media_content\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_media_content_locales_locale_parent_id_uniqu\` ON \`_pages_v_blocks_media_content_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_media_content_locales_parent_id_idx\` ON \`_pages_v_blocks_media_content_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_menu_highlights\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`source\` text DEFAULT 'featured',
  	\`category_id\` integer,
  	\`limit\` numeric DEFAULT 6,
  	\`show_menu_link\` integer DEFAULT true,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`category_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_highlights_order_idx\` ON \`_pages_v_blocks_menu_highlights\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_highlights_parent_id_idx\` ON \`_pages_v_blocks_menu_highlights\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_highlights_path_idx\` ON \`_pages_v_blocks_menu_highlights\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_highlights_category_idx\` ON \`_pages_v_blocks_menu_highlights\` (\`category_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_menu_highlights_locales\` (
  	\`heading\` text,
  	\`intro\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_menu_highlights\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_menu_highlights_locales_locale_parent_id_uni\` ON \`_pages_v_blocks_menu_highlights_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_menu_highlights_locales_parent_id_idx\` ON \`_pages_v_blocks_menu_highlights_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_full_menu\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`show_sold_out\` integer DEFAULT true,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_full_menu_order_idx\` ON \`_pages_v_blocks_full_menu\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_full_menu_parent_id_idx\` ON \`_pages_v_blocks_full_menu\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_full_menu_path_idx\` ON \`_pages_v_blocks_full_menu\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_full_menu_locales\` (
  	\`heading\` text,
  	\`intro\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_full_menu\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_full_menu_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_full_menu_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_full_menu_locales_parent_id_idx\` ON \`_pages_v_blocks_full_menu_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gallery_order_idx\` ON \`_pages_v_blocks_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gallery_parent_id_idx\` ON \`_pages_v_blocks_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gallery_path_idx\` ON \`_pages_v_blocks_gallery\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_gallery_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_gallery\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_gallery_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_gallery_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_gallery_locales_parent_id_idx\` ON \`_pages_v_blocks_gallery_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_testimonials_quotes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`author\` text,
  	\`source\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_testimonials\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_testimonials_quotes_order_idx\` ON \`_pages_v_blocks_testimonials_quotes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_testimonials_quotes_parent_id_idx\` ON \`_pages_v_blocks_testimonials_quotes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_testimonials_quotes_locales\` (
  	\`quote\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_testimonials_quotes\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_testimonials_quotes_locales_locale_parent_id\` ON \`_pages_v_blocks_testimonials_quotes_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_testimonials_quotes_locales_parent_id_idx\` ON \`_pages_v_blocks_testimonials_quotes_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_testimonials\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_testimonials_order_idx\` ON \`_pages_v_blocks_testimonials\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_testimonials_parent_id_idx\` ON \`_pages_v_blocks_testimonials\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_testimonials_path_idx\` ON \`_pages_v_blocks_testimonials\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_testimonials_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_testimonials\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_testimonials_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_testimonials_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_testimonials_locales_parent_id_idx\` ON \`_pages_v_blocks_testimonials_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_faq_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_faq\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_faq_items_order_idx\` ON \`_pages_v_blocks_faq_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_faq_items_parent_id_idx\` ON \`_pages_v_blocks_faq_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_faq_items_locales\` (
  	\`question\` text,
  	\`answer\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_faq_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_faq_items_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_faq_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_faq_items_locales_parent_id_idx\` ON \`_pages_v_blocks_faq_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_faq\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_faq_order_idx\` ON \`_pages_v_blocks_faq\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_faq_parent_id_idx\` ON \`_pages_v_blocks_faq\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_faq_path_idx\` ON \`_pages_v_blocks_faq\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_faq_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_faq\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_faq_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_faq_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_faq_locales_parent_id_idx\` ON \`_pages_v_blocks_faq_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_visit_us\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_visit_us_order_idx\` ON \`_pages_v_blocks_visit_us\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_visit_us_parent_id_idx\` ON \`_pages_v_blocks_visit_us\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_visit_us_path_idx\` ON \`_pages_v_blocks_visit_us\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_visit_us_locales\` (
  	\`heading\` text,
  	\`intro\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_visit_us\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_visit_us_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_visit_us_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_visit_us_locales_parent_id_idx\` ON \`_pages_v_blocks_visit_us_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_cta_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`link_appearance\` text DEFAULT 'primary',
  	\`_uuid\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_cta\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_cta_links_order_idx\` ON \`_pages_v_blocks_cta_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_cta_links_parent_id_idx\` ON \`_pages_v_blocks_cta_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_cta_links_link_link_reference_idx\` ON \`_pages_v_blocks_cta_links\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_cta_links_locales\` (
  	\`link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_cta_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_cta_links_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_cta_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_cta_links_locales_parent_id_idx\` ON \`_pages_v_blocks_cta_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_cta\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_cta_order_idx\` ON \`_pages_v_blocks_cta\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_cta_parent_id_idx\` ON \`_pages_v_blocks_cta\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_cta_path_idx\` ON \`_pages_v_blocks_cta\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_cta_locales\` (
  	\`heading\` text,
  	\`body\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_cta\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_blocks_cta_locales_locale_parent_id_unique\` ON \`_pages_v_blocks_cta_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_cta_locales_parent_id_idx\` ON \`_pages_v_blocks_cta_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_slug\` text,
  	\`version_published_at\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`snapshot\` integer,
  	\`published_locale\` text,
  	\`latest\` integer,
  	\`autosave\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_parent_idx\` ON \`_pages_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_slug_idx\` ON \`_pages_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_updated_at_idx\` ON \`_pages_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_created_at_idx\` ON \`_pages_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version__status_idx\` ON \`_pages_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_created_at_idx\` ON \`_pages_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_updated_at_idx\` ON \`_pages_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_snapshot_idx\` ON \`_pages_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_published_locale_idx\` ON \`_pages_v\` (\`published_locale\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_latest_idx\` ON \`_pages_v\` (\`latest\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_autosave_idx\` ON \`_pages_v\` (\`autosave\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_locales\` (
  	\`version_title\` text,
  	\`version_meta_title\` text,
  	\`version_meta_description\` text,
  	\`version_meta_image_id\` integer,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`version_meta_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_version_meta_version_meta_image_idx\` ON \`_pages_v_locales\` (\`version_meta_image_id\`,\`_locale\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_locales_locale_parent_id_unique\` ON \`_pages_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_locales_parent_id_idx\` ON \`_pages_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	\`locale\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_texts_order_parent\` ON \`_pages_v_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_texts_locale_parent\` ON \`_pages_v_texts\` (\`locale\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`categories_id\` integer,
  	\`menu_items_id\` integer,
  	\`media_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`categories_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`menu_items_id\`) REFERENCES \`menu_items\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_order_idx\` ON \`_pages_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_parent_idx\` ON \`_pages_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_path_idx\` ON \`_pages_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_categories_id_idx\` ON \`_pages_v_rels\` (\`categories_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_menu_items_id_idx\` ON \`_pages_v_rels\` (\`menu_items_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_media_id_idx\` ON \`_pages_v_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE TABLE \`menu_items_tags\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`menu_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`menu_items_tags_order_idx\` ON \`menu_items_tags\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`menu_items_tags_parent_idx\` ON \`menu_items_tags\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`menu_items_variants\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`price\` numeric,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`menu_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`menu_items_variants_order_idx\` ON \`menu_items_variants\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`menu_items_variants_parent_id_idx\` ON \`menu_items_variants\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`menu_items_variants_locales\` (
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`menu_items_variants\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`menu_items_variants_locales_locale_parent_id_unique\` ON \`menu_items_variants_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`menu_items_variants_locales_parent_id_idx\` ON \`menu_items_variants_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`menu_items\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`price\` numeric,
  	\`compare_at_price\` numeric,
  	\`image_id\` integer,
  	\`slug\` text,
  	\`category_id\` integer,
  	\`availability\` text DEFAULT 'available',
  	\`badge\` text,
  	\`featured\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`_status\` text DEFAULT 'draft',
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`category_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`menu_items__order_idx\` ON \`menu_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`menu_items_image_idx\` ON \`menu_items\` (\`image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`menu_items_slug_idx\` ON \`menu_items\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`menu_items_category_idx\` ON \`menu_items\` (\`category_id\`);`)
  await db.run(sql`CREATE INDEX \`menu_items_updated_at_idx\` ON \`menu_items\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`menu_items_created_at_idx\` ON \`menu_items\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`menu_items__status_idx\` ON \`menu_items\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`menu_items_locales\` (
  	\`name\` text,
  	\`description\` text,
  	\`meta_title\` text,
  	\`meta_description\` text,
  	\`meta_image_id\` integer,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`meta_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`menu_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`menu_items_meta_meta_image_idx\` ON \`menu_items_locales\` (\`meta_image_id\`,\`_locale\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`menu_items_locales_locale_parent_id_unique\` ON \`menu_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`menu_items_locales_parent_id_idx\` ON \`menu_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`menu_items_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`media_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`menu_items\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`menu_items_rels_order_idx\` ON \`menu_items_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`menu_items_rels_parent_idx\` ON \`menu_items_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`menu_items_rels_path_idx\` ON \`menu_items_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`menu_items_rels_media_id_idx\` ON \`menu_items_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE TABLE \`_menu_items_v_version_tags\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_menu_items_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_menu_items_v_version_tags_order_idx\` ON \`_menu_items_v_version_tags\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_version_tags_parent_idx\` ON \`_menu_items_v_version_tags\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_menu_items_v_version_variants\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`price\` numeric,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_menu_items_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_menu_items_v_version_variants_order_idx\` ON \`_menu_items_v_version_variants\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_version_variants_parent_id_idx\` ON \`_menu_items_v_version_variants\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_menu_items_v_version_variants_locales\` (
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_menu_items_v_version_variants\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_menu_items_v_version_variants_locales_locale_parent_id_uniq\` ON \`_menu_items_v_version_variants_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_version_variants_locales_parent_id_idx\` ON \`_menu_items_v_version_variants_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_menu_items_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version__order\` text,
  	\`version_price\` numeric,
  	\`version_compare_at_price\` numeric,
  	\`version_image_id\` integer,
  	\`version_slug\` text,
  	\`version_category_id\` integer,
  	\`version_availability\` text DEFAULT 'available',
  	\`version_badge\` text,
  	\`version_featured\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`snapshot\` integer,
  	\`published_locale\` text,
  	\`latest\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`menu_items\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_category_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_menu_items_v_parent_idx\` ON \`_menu_items_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_version_version__order_idx\` ON \`_menu_items_v\` (\`version__order\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_version_version_image_idx\` ON \`_menu_items_v\` (\`version_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_version_version_slug_idx\` ON \`_menu_items_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_version_version_category_idx\` ON \`_menu_items_v\` (\`version_category_id\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_version_version_updated_at_idx\` ON \`_menu_items_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_version_version_created_at_idx\` ON \`_menu_items_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_version_version__status_idx\` ON \`_menu_items_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_created_at_idx\` ON \`_menu_items_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_updated_at_idx\` ON \`_menu_items_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_snapshot_idx\` ON \`_menu_items_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_published_locale_idx\` ON \`_menu_items_v\` (\`published_locale\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_latest_idx\` ON \`_menu_items_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`_menu_items_v_locales\` (
  	\`version_name\` text,
  	\`version_description\` text,
  	\`version_meta_title\` text,
  	\`version_meta_description\` text,
  	\`version_meta_image_id\` integer,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`version_meta_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_menu_items_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_menu_items_v_version_meta_version_meta_image_idx\` ON \`_menu_items_v_locales\` (\`version_meta_image_id\`,\`_locale\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`_menu_items_v_locales_locale_parent_id_unique\` ON \`_menu_items_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_locales_parent_id_idx\` ON \`_menu_items_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_menu_items_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`media_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_menu_items_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_menu_items_v_rels_order_idx\` ON \`_menu_items_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_rels_parent_idx\` ON \`_menu_items_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_rels_path_idx\` ON \`_menu_items_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_menu_items_v_rels_media_id_idx\` ON \`_menu_items_v_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE TABLE \`categories\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`image_id\` integer,
  	\`slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`categories__order_idx\` ON \`categories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`categories_image_idx\` ON \`categories\` (\`image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`categories_slug_idx\` ON \`categories\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`categories_updated_at_idx\` ON \`categories\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`categories_created_at_idx\` ON \`categories\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`categories_locales\` (
  	\`name\` text NOT NULL,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`categories_locales_locale_parent_id_unique\` ON \`categories_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`categories_locales_parent_id_idx\` ON \`categories_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`media\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`prefix\` text DEFAULT '',
  	\`_objectkey\` text,
  	\`folder_id\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric,
  	\`sizes_thumbnail_url\` text,
  	\`sizes_thumbnail_width\` numeric,
  	\`sizes_thumbnail_height\` numeric,
  	\`sizes_thumbnail_mime_type\` text,
  	\`sizes_thumbnail_filesize\` numeric,
  	\`sizes_thumbnail_filename\` text,
  	\`sizes_card_url\` text,
  	\`sizes_card_width\` numeric,
  	\`sizes_card_height\` numeric,
  	\`sizes_card_mime_type\` text,
  	\`sizes_card_filesize\` numeric,
  	\`sizes_card_filename\` text,
  	\`sizes_hero_url\` text,
  	\`sizes_hero_width\` numeric,
  	\`sizes_hero_height\` numeric,
  	\`sizes_hero_mime_type\` text,
  	\`sizes_hero_filesize\` numeric,
  	\`sizes_hero_filename\` text,
  	\`sizes_og_url\` text,
  	\`sizes_og_width\` numeric,
  	\`sizes_og_height\` numeric,
  	\`sizes_og_mime_type\` text,
  	\`sizes_og_filesize\` numeric,
  	\`sizes_og_filename\` text,
  	FOREIGN KEY (\`folder_id\`) REFERENCES \`payload_folders\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`media_folder_idx\` ON \`media\` (\`folder_id\`);`)
  await db.run(sql`CREATE INDEX \`media_updated_at_idx\` ON \`media\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`media_created_at_idx\` ON \`media\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`media_filename_idx\` ON \`media\` (\`filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_thumbnail_sizes_thumbnail_filename_idx\` ON \`media\` (\`sizes_thumbnail_filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_card_sizes_card_filename_idx\` ON \`media\` (\`sizes_card_filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_hero_sizes_hero_filename_idx\` ON \`media\` (\`sizes_hero_filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_og_sizes_og_filename_idx\` ON \`media\` (\`sizes_og_filename\`);`)
  await db.run(sql`CREATE TABLE \`media_locales\` (
  	\`alt\` text NOT NULL,
  	\`caption\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`media_locales_locale_parent_id_unique\` ON \`media_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`media_locales_parent_id_idx\` ON \`media_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`subscribers\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`email\` text NOT NULL,
  	\`locale\` text DEFAULT 'en',
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`subscribers_email_idx\` ON \`subscribers\` (\`email\`);`)
  await db.run(sql`CREATE INDEX \`subscribers_updated_at_idx\` ON \`subscribers\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`subscribers_created_at_idx\` ON \`subscribers\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`catering_requests\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`email\` text NOT NULL,
  	\`phone\` text,
  	\`event_date\` text,
  	\`headcount\` numeric,
  	\`budget\` text,
  	\`occasion\` text,
  	\`fulfillment\` text DEFAULT 'pickup',
  	\`notes\` text,
  	\`status\` text DEFAULT 'new',
  	\`locale\` text DEFAULT 'en',
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`catering_requests_updated_at_idx\` ON \`catering_requests\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`catering_requests_created_at_idx\` ON \`catering_requests\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`contact_messages\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`email\` text NOT NULL,
  	\`phone\` text,
  	\`topic\` text,
  	\`message\` text NOT NULL,
  	\`status\` text DEFAULT 'new',
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`contact_messages_updated_at_idx\` ON \`contact_messages\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`contact_messages_created_at_idx\` ON \`contact_messages\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`users_roles\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`users_roles_order_idx\` ON \`users_roles\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`users_roles_parent_idx\` ON \`users_roles\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`users_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`users_sessions_order_idx\` ON \`users_sessions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`users_sessions_parent_id_idx\` ON \`users_sessions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`users\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text DEFAULT 'Sandpiper team' NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`email\` text NOT NULL,
  	\`reset_password_token\` text,
  	\`reset_password_expiration\` text,
  	\`salt\` text,
  	\`hash\` text,
  	\`reset_password_requested_at\` text,
  	\`login_attempts\` numeric DEFAULT 0,
  	\`lock_until\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`users_updated_at_idx\` ON \`users\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`users_created_at_idx\` ON \`users\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`users_email_idx\` ON \`users\` (\`email\`);`)
  await db.run(sql`CREATE TABLE \`payload_kv\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`data\` text NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payload_kv_key_idx\` ON \`payload_kv\` (\`key\`);`)
  await db.run(sql`CREATE TABLE \`payload_folders_folder_type\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_folders\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_folders_folder_type_order_idx\` ON \`payload_folders_folder_type\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_folders_folder_type_parent_idx\` ON \`payload_folders_folder_type\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_folders\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`folder_id\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`folder_id\`) REFERENCES \`payload_folders\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_folders_name_idx\` ON \`payload_folders\` (\`name\`);`)
  await db.run(sql`CREATE INDEX \`payload_folders_folder_idx\` ON \`payload_folders\` (\`folder_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_folders_updated_at_idx\` ON \`payload_folders\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_folders_created_at_idx\` ON \`payload_folders\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`global_slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_global_slug_idx\` ON \`payload_locked_documents\` (\`global_slug\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_updated_at_idx\` ON \`payload_locked_documents\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_created_at_idx\` ON \`payload_locked_documents\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`pages_id\` integer,
  	\`menu_items_id\` integer,
  	\`categories_id\` integer,
  	\`media_id\` integer,
  	\`subscribers_id\` integer,
  	\`catering_requests_id\` integer,
  	\`contact_messages_id\` integer,
  	\`users_id\` integer,
  	\`payload_folders_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`pages_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`menu_items_id\`) REFERENCES \`menu_items\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`categories_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`subscribers_id\`) REFERENCES \`subscribers\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`catering_requests_id\`) REFERENCES \`catering_requests\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`contact_messages_id\`) REFERENCES \`contact_messages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`payload_folders_id\`) REFERENCES \`payload_folders\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_pages_id_idx\` ON \`payload_locked_documents_rels\` (\`pages_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_menu_items_id_idx\` ON \`payload_locked_documents_rels\` (\`menu_items_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_categories_id_idx\` ON \`payload_locked_documents_rels\` (\`categories_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_subscribers_id_idx\` ON \`payload_locked_documents_rels\` (\`subscribers_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_catering_requests_id_idx\` ON \`payload_locked_documents_rels\` (\`catering_requests_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_contact_messages_id_idx\` ON \`payload_locked_documents_rels\` (\`contact_messages_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_payload_folders_id_idx\` ON \`payload_locked_documents_rels\` (\`payload_folders_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text,
  	\`value\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_key_idx\` ON \`payload_preferences\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_updated_at_idx\` ON \`payload_preferences\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_created_at_idx\` ON \`payload_preferences\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_preferences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_order_idx\` ON \`payload_preferences_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_parent_idx\` ON \`payload_preferences_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_path_idx\` ON \`payload_preferences_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_users_id_idx\` ON \`payload_preferences_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_migrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`batch\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_migrations_updated_at_idx\` ON \`payload_migrations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_migrations_created_at_idx\` ON \`payload_migrations\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_socials\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`platform\` text NOT NULL,
  	\`url\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_socials_order_idx\` ON \`site_settings_socials\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_socials_parent_id_idx\` ON \`site_settings_socials\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_hours\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`time\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_hours_order_idx\` ON \`site_settings_hours\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_hours_parent_id_idx\` ON \`site_settings_hours\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_hours_locales\` (
  	\`days\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings_hours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_hours_locales_locale_parent_id_unique\` ON \`site_settings_hours_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_hours_locales_parent_id_idx\` ON \`site_settings_hours_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`site_name\` text DEFAULT 'Sandpiper' NOT NULL,
  	\`logo_id\` integer,
  	\`email\` text,
  	\`phone\` text,
  	\`whatsapp\` text,
  	\`map_url\` text,
  	\`announcement_enabled\` integer,
  	\`announcement_link_type\` text DEFAULT 'reference',
  	\`announcement_link_new_tab\` integer,
  	\`announcement_link_reference_id\` integer,
  	\`announcement_link_url\` text,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`announcement_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_logo_idx\` ON \`site_settings\` (\`logo_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_announcement_link_announcement_link_refere_idx\` ON \`site_settings\` (\`announcement_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_locales\` (
  	\`tagline\` text,
  	\`address\` text,
  	\`announcement\` text,
  	\`announcement_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_locales_locale_parent_id_unique\` ON \`site_settings_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_locales_parent_id_idx\` ON \`site_settings_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`header_nav_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	\`icon\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`header\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`header_nav_items_order_idx\` ON \`header_nav_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`header_nav_items_parent_id_idx\` ON \`header_nav_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`header_nav_items_link_link_reference_idx\` ON \`header_nav_items\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`header_nav_items_locales\` (
  	\`link_label\` text NOT NULL,
  	\`badge\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`header_nav_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`header_nav_items_locales_locale_parent_id_unique\` ON \`header_nav_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`header_nav_items_locales_parent_id_idx\` ON \`header_nav_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`header_info_bar\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`header\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`header_info_bar_order_idx\` ON \`header_info_bar\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`header_info_bar_parent_id_idx\` ON \`header_info_bar\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`header_info_bar_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`header_info_bar\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`header_info_bar_locales_locale_parent_id_unique\` ON \`header_info_bar_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`header_info_bar_locales_parent_id_idx\` ON \`header_info_bar_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`header_ticker\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`header\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`header_ticker_order_idx\` ON \`header_ticker\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`header_ticker_parent_id_idx\` ON \`header_ticker\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`header_ticker_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`header_ticker\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`header_ticker_locales_locale_parent_id_unique\` ON \`header_ticker_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`header_ticker_locales_parent_id_idx\` ON \`header_ticker_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`header\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`cta_type\` text DEFAULT 'reference',
  	\`cta_new_tab\` integer,
  	\`cta_reference_id\` integer,
  	\`cta_url\` text,
  	\`cta_appearance\` text DEFAULT 'primary',
  	\`promo_link_type\` text DEFAULT 'reference',
  	\`promo_link_new_tab\` integer,
  	\`promo_link_reference_id\` integer,
  	\`promo_link_url\` text,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`cta_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`promo_link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`header_cta_cta_reference_idx\` ON \`header\` (\`cta_reference_id\`);`)
  await db.run(sql`CREATE INDEX \`header_promo_link_promo_link_reference_idx\` ON \`header\` (\`promo_link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`header_locales\` (
  	\`cta_label\` text,
  	\`cta_badge\` text,
  	\`contact_heading\` text,
  	\`promo_eyebrow\` text,
  	\`promo_heading\` text,
  	\`promo_link_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`header\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`header_locales_locale_parent_id_unique\` ON \`header_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`header_locales_parent_id_idx\` ON \`header_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_nav_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_reference_id\` integer,
  	\`link_url\` text,
  	FOREIGN KEY (\`link_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_nav_items_order_idx\` ON \`footer_nav_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_nav_items_parent_id_idx\` ON \`footer_nav_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`footer_nav_items_link_link_reference_idx\` ON \`footer_nav_items\` (\`link_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_nav_items_locales\` (
  	\`link_label\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer_nav_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`footer_nav_items_locales_locale_parent_id_unique\` ON \`footer_nav_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`footer_nav_items_locales_parent_id_idx\` ON \`footer_nav_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`cta_type\` text DEFAULT 'reference',
  	\`cta_new_tab\` integer,
  	\`cta_reference_id\` integer,
  	\`cta_url\` text,
  	\`wordmark\` text,
  	\`newsletter_enabled\` integer DEFAULT true,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`cta_reference_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_cta_cta_reference_idx\` ON \`footer\` (\`cta_reference_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_locales\` (
  	\`blurb\` text,
  	\`cta_label\` text,
  	\`explore_heading\` text,
  	\`visit_heading\` text,
  	\`copyright\` text,
  	\`note\` text,
  	\`newsletter_heading\` text,
  	\`newsletter_body\` text,
  	\`newsletter_placeholder\` text,
  	\`newsletter_button_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`footer_locales_locale_parent_id_unique\` ON \`footer_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`footer_locales_parent_id_idx\` ON \`footer_locales\` (\`_parent_id\`);`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`pages_blocks_landing_hero_slides\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_landing_hero\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_landing_hero_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_landing_favorites_dishes\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_landing_favorites_dishes_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_landing_favorites\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_landing_favorites_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_landing_social_photos\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_landing_social_photos_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_landing_social\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_landing_social_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_home_hero_links\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_home_hero_links_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_home_hero_slides\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_home_hero_slides_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_home_hero\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_home_hero_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_ribbons\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_menu_board\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_menu_board_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_plate_parade\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_plate_parade_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_coffee_orbit\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_coffee_orbit_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_mural_story_callouts\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_mural_story_callouts_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_mural_story\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_mural_story_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gram_wall\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gram_wall_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_review_thread_ratings\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_review_thread_reviews\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_review_thread_reviews_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_review_thread\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_review_thread_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_visit_hours\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_visit_hours_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_sun_cta\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_sun_cta_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_hero_links\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_hero_links_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_hero_facts\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_hero_facts_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_hero\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_hero_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_ribbon\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_menu_categories_items\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_menu_categories_items_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_menu_categories\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_menu_categories_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_menu\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_menu_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_use_cases_cases\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_use_cases_cases_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_use_cases\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_use_cases_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_steps_steps\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_steps_steps_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_steps\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_steps_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_quote_faqs\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_quote_faqs_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_quote\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_catering_quote_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_hero_amounts\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_hero\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_hero_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_steps_steps\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_steps_steps_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_steps\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_steps_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_panels_panels\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_panels_panels_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_panels\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_faq_items\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_faq_items_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_faq\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gift_card_faq_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_hero_polaroids\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_hero\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_belief_plates\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_belief\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_kitchen_pillars\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_kitchen\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_gallery_photos\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_gallery\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_team_members\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_team\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_team_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_closing_links\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_closing_links_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_about_closing\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_contact_hero_links\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_contact_hero_links_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_contact_hero_hours_rows\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_contact_hero\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_contact_form_details\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_contact_form\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_contact_form_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_contact_find_facts\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_contact_find\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_contact_find_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_order_hero\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_order_hero_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_order_choices_pickup_steps\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_order_choices_delivery_apps\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_order_choices\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_order_choices_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_menu_browser\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_menu_browser_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_hero_links\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_hero_links_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_hero\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_hero_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_content\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_content_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_media_content_links\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_media_content_links_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_media_content\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_media_content_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_menu_highlights\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_menu_highlights_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_full_menu\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_full_menu_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gallery\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_gallery_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_testimonials_quotes\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_testimonials_quotes_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_testimonials\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_testimonials_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_faq_items\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_faq_items_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_faq\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_faq_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_visit_us\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_visit_us_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_cta_links\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_cta_links_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_cta\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_cta_locales\`;`)
  await db.run(sql`DROP TABLE \`pages\`;`)
  await db.run(sql`DROP TABLE \`pages_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_texts\`;`)
  await db.run(sql`DROP TABLE \`pages_rels\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_hero_slides\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_hero\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_hero_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_favorites_dishes\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_favorites_dishes_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_favorites\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_favorites_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_social_photos\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_social_photos_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_social\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_landing_social_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_home_hero_links\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_home_hero_links_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_home_hero_slides\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_home_hero_slides_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_home_hero\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_home_hero_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_ribbons\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_menu_board\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_menu_board_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_plate_parade\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_plate_parade_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_coffee_orbit\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_coffee_orbit_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_mural_story_callouts\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_mural_story_callouts_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_mural_story\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_mural_story_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gram_wall\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gram_wall_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_review_thread_ratings\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_review_thread_reviews\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_review_thread_reviews_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_review_thread\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_review_thread_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_visit_hours\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_visit_hours_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_sun_cta\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_sun_cta_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_hero_links\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_hero_links_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_hero_facts\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_hero_facts_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_hero\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_hero_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_ribbon\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_menu_categories_items\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_menu_categories_items_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_menu_categories\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_menu_categories_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_menu\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_menu_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_use_cases_cases\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_use_cases_cases_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_use_cases\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_use_cases_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_steps_steps\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_steps_steps_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_steps\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_steps_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_quote_faqs\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_quote_faqs_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_quote\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_catering_quote_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_hero_amounts\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_hero\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_hero_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_steps_steps\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_steps_steps_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_steps\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_steps_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_panels_panels\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_panels_panels_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_panels\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_faq_items\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_faq_items_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_faq\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gift_card_faq_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_hero_polaroids\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_hero\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_belief_plates\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_belief\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_kitchen_pillars\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_kitchen\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_gallery_photos\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_gallery\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_team_members\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_team\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_team_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_closing_links\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_closing_links_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_about_closing\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_contact_hero_links\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_contact_hero_links_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_contact_hero_hours_rows\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_contact_hero\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_contact_form_details\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_contact_form\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_contact_form_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_contact_find_facts\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_contact_find\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_contact_find_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_order_hero\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_order_hero_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_order_choices_pickup_steps\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_order_choices_delivery_apps\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_order_choices\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_order_choices_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_menu_browser\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_menu_browser_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_hero_links\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_hero_links_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_hero\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_hero_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_content\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_content_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_media_content_links\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_media_content_links_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_media_content\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_media_content_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_menu_highlights\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_menu_highlights_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_full_menu\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_full_menu_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gallery\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_gallery_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_testimonials_quotes\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_testimonials_quotes_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_testimonials\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_testimonials_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_faq_items\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_faq_items_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_faq\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_faq_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_visit_us\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_visit_us_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_cta_links\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_cta_links_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_cta\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_cta_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_texts\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_rels\`;`)
  await db.run(sql`DROP TABLE \`menu_items_tags\`;`)
  await db.run(sql`DROP TABLE \`menu_items_variants\`;`)
  await db.run(sql`DROP TABLE \`menu_items_variants_locales\`;`)
  await db.run(sql`DROP TABLE \`menu_items\`;`)
  await db.run(sql`DROP TABLE \`menu_items_locales\`;`)
  await db.run(sql`DROP TABLE \`menu_items_rels\`;`)
  await db.run(sql`DROP TABLE \`_menu_items_v_version_tags\`;`)
  await db.run(sql`DROP TABLE \`_menu_items_v_version_variants\`;`)
  await db.run(sql`DROP TABLE \`_menu_items_v_version_variants_locales\`;`)
  await db.run(sql`DROP TABLE \`_menu_items_v\`;`)
  await db.run(sql`DROP TABLE \`_menu_items_v_locales\`;`)
  await db.run(sql`DROP TABLE \`_menu_items_v_rels\`;`)
  await db.run(sql`DROP TABLE \`categories\`;`)
  await db.run(sql`DROP TABLE \`categories_locales\`;`)
  await db.run(sql`DROP TABLE \`media\`;`)
  await db.run(sql`DROP TABLE \`media_locales\`;`)
  await db.run(sql`DROP TABLE \`subscribers\`;`)
  await db.run(sql`DROP TABLE \`catering_requests\`;`)
  await db.run(sql`DROP TABLE \`contact_messages\`;`)
  await db.run(sql`DROP TABLE \`users_roles\`;`)
  await db.run(sql`DROP TABLE \`users_sessions\`;`)
  await db.run(sql`DROP TABLE \`users\`;`)
  await db.run(sql`DROP TABLE \`payload_kv\`;`)
  await db.run(sql`DROP TABLE \`payload_folders_folder_type\`;`)
  await db.run(sql`DROP TABLE \`payload_folders\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_migrations\`;`)
  await db.run(sql`DROP TABLE \`site_settings_socials\`;`)
  await db.run(sql`DROP TABLE \`site_settings_hours\`;`)
  await db.run(sql`DROP TABLE \`site_settings_hours_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`site_settings_locales\`;`)
  await db.run(sql`DROP TABLE \`header_nav_items\`;`)
  await db.run(sql`DROP TABLE \`header_nav_items_locales\`;`)
  await db.run(sql`DROP TABLE \`header_info_bar\`;`)
  await db.run(sql`DROP TABLE \`header_info_bar_locales\`;`)
  await db.run(sql`DROP TABLE \`header_ticker\`;`)
  await db.run(sql`DROP TABLE \`header_ticker_locales\`;`)
  await db.run(sql`DROP TABLE \`header\`;`)
  await db.run(sql`DROP TABLE \`header_locales\`;`)
  await db.run(sql`DROP TABLE \`footer_nav_items\`;`)
  await db.run(sql`DROP TABLE \`footer_nav_items_locales\`;`)
  await db.run(sql`DROP TABLE \`footer\`;`)
  await db.run(sql`DROP TABLE \`footer_locales\`;`)
}
