// `npm run sync:landing` (dry run: `SYNC_DRY=1 npm run sync:landing`) — applies the landing v2 content (home page, header nav,
// footer) to a database that already has content. `npm run seed` only fills an empty site.
// Backs up the current home page + header + footer to ./.landing-sync-backup-<time>.json first.
// Production: set NODE_ENV=production (runs pending migrations, no dev push), DATABASE_URI and
// BLOB_READ_WRITE_TOKEN, exactly like `npm run seed:direct`.
import { writeFileSync } from 'fs';
import path from 'path';
import { getPayload } from 'payload';

import config from '../src/payload.config';
import { footerContent, headerNavItems, homeLayout } from '../src/cms/seed/home';
import type { PageIds, Upload } from '../src/cms/seed/home';

// An env flag, not `--dry`: `payload run` does not pass CLI arguments through to the script.
const dry = process.env['SYNC_DRY'] === '1';
const payload = await getPayload({ config });
const base = { locale: 'en', overrideAccess: true, context: { disableRevalidate: true } } as const;
const exit = async (code: number) => {
  await payload.db.destroy?.();
  process.exit(code);
};

const pageId = async (slug: string) => {
  const { docs } = await payload.find({
    ...base,
    collection: 'pages',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  });
  const doc = docs[0];
  if (!doc) throw new Error(`Page "${slug}" not found — seed the site first.`);
  return doc;
};

try {
  const home = await pageId('home');
  const pages: PageIds = {
    menu: (await pageId('menu')).id,
    order: (await pageId('order')).id,
    about: (await pageId('about')).id,
    catering: (await pageId('catering')).id,
    giftCards: (await pageId('gift-cards')).id,
    contact: (await pageId('contact')).id,
  };

  const itemIds = new Map<string, number>();
  for (const name of ['Classic Breakfast', 'Grilled Muffin with Butter', 'Meat Eggs & Cheese']) {
    const { docs } = await payload.find({
      ...base,
      collection: 'menu-items',
      where: { name: { equals: name } },
      limit: 1,
      depth: 0,
    });
    if (!docs[0]) throw new Error(`Menu item "${name}" not found.`);
    itemIds.set(name, docs[0].id);
  }

  const created: string[] = [];
  const upload: Upload = async (file, alt, focal) => {
    const { docs } = await payload.find({
      ...base,
      collection: 'media',
      where: { filename: { equals: file } },
      limit: 1,
      depth: 0,
    });
    if (docs[0]) return docs[0].id;
    created.push(file);
    if (dry) return -1;
    const doc = await payload.create({
      ...base,
      collection: 'media',
      data: { alt, ...focal },
      filePath: path.resolve('src/cms/seed/images', file),
      overwriteExistingFiles: true,
    });
    return doc.id;
  };

  const layout = await homeLayout(upload, pages, (name) => itemIds.get(name) as number);

  const [header, footer] = await Promise.all([
    payload.findGlobal({ ...base, slug: 'header', depth: 0 }),
    payload.findGlobal({ ...base, slug: 'footer', depth: 0 }),
  ]);
  const backup = path.resolve(`.landing-sync-backup-${Date.now()}.json`);
  writeFileSync(backup, JSON.stringify({ home, header, footer }, null, 2));
  console.log(`Backup written: ${backup}`);

  if (dry) {
    console.log(`[dry] would upload: ${created.join(', ') || 'nothing'}`);
    console.log(`[dry] home layout → ${layout.map((b) => b.blockType).join(', ')}`);
    console.log('[dry] would update header nav + footer. Nothing written.');
    await exit(0);
  }

  await payload.update({
    ...base,
    collection: 'pages',
    id: home.id,
    data: { layout: layout as never, _status: 'published' },
  });
  await payload.updateGlobal({
    ...base,
    slug: 'header',
    data: { navItems: headerNavItems(pages), infoBar: [], ticker: [] },
  });
  await payload.updateGlobal({ ...base, slug: 'footer', data: footerContent(pages) });

  console.log(`Uploaded: ${created.join(', ') || 'nothing'}. Home, header and footer updated.`);
  await exit(0);
} catch (error) {
  console.error('Sync failed:', error);
  await exit(1);
}
