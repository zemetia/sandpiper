import { timingSafeEqual } from 'crypto';
import path from 'path';
import type { Endpoint, Payload, PayloadRequest } from 'payload';

import { aboutLayout } from './about';
import { cateringLayout } from './catering';
import { contactLayout } from './contact';
import { categories, menuItems } from './content';
import { giftCardLayout } from './giftCards';
import { footerContent, headerNavItems, homeLayout } from './home';
import { menuLayout } from './menu';
import { orderLayout } from './order';

const imagesDir = path.resolve(process.cwd(), 'src/cms/seed/images');

type Appearance = 'primary' | 'outline' | 'link';

const pageLink = (id: number | string, label: string, appearance?: Appearance) => ({
  type: 'reference' as const,
  reference: id as number,
  label,
  ...(appearance ? { appearance } : {}),
});

export async function seed(payload: Payload, req: PayloadRequest) {
  // Pin the locale on every call: the Local API writes `locale` back onto the shared `req`,
  // so one `locale: 'id'` update would otherwise make every later write Indonesian.
  const base = {
    req,
    locale: 'en',
    overrideAccess: true,
    context: { disableRevalidate: true },
  } as const;

  // ─── Users ───────────────────────────────────────────────────────────────
  // A fresh DB gets its first admin from env; credentials never live in the repo.
  const { SEED_ADMIN_EMAIL: email, SEED_ADMIN_PASSWORD: password } = process.env;
  const { totalDocs: userCount } = await payload.count({ ...base, collection: 'users' });
  if (userCount === 0 && email && password) {
    await payload.create({
      ...base,
      collection: 'users',
      data: {
        name: process.env.SEED_ADMIN_NAME || 'Sandpiper team',
        email,
        password,
        roles: ['admin'],
      },
    });
  }

  // Users created before roles existed have none — promote them so nobody is locked out.
  const roleless = await payload.find({
    ...base,
    collection: 'users',
    where: { roles: { exists: false } },
    limit: 100,
  });
  for (const u of roleless.docs) {
    await payload.update({ ...base, collection: 'users', id: u.id, data: { roles: ['admin'] } });
  }

  // ─── Media ───────────────────────────────────────────────────────────────
  const uploaded = new Map<string, number>();
  const upload = async (file: string, alt: string, focal?: { focalX: number; focalY: number }) => {
    const known = uploaded.get(file);
    if (known) return known;
    const doc = await payload.create({
      ...base,
      collection: 'media',
      data: { alt, ...focal },
      filePath: path.join(imagesDir, file),
      // Keep the photo's own name: without this, a file already in ./media (an earlier local
      // seed) makes Payload save "photo-1.webp", which no other environment has.
      overwriteExistingFiles: true,
    });
    uploaded.set(file, doc.id);
    return doc.id;
  };

  // ─── Menu ────────────────────────────────────────────────────────────────
  const categoryIds: Record<string, number> = {};
  for (const c of categories) {
    const doc = await payload.create({
      ...base,
      collection: 'categories',
      data: {
        name: c.name,
        slug: c.slug,
        description: c.description,
        ...('image' in c ? { image: await upload(c.image, `${c.name} at Sandpiper`) } : {}),
      },
    });
    await payload.update({
      ...base,
      collection: 'categories',
      id: doc.id,
      locale: 'id',
      data: { name: c.id },
    });
    categoryIds[c.slug] = doc.id;
  }

  const itemIds: Record<string, number> = {};
  for (const item of menuItems) {
    const { category, image, ...data } = item;
    const doc = await payload.create({
      ...base,
      collection: 'menu-items',
      data: {
        ...data,
        category: categoryIds[category] as number,
        tags: data.tags as never,
        availability: data.availability ?? 'available',
        ...(image ? { image: await upload(image, data.name) } : {}),
        _status: 'published',
      },
    });
    itemIds[data.name] = doc.id;
  }

  // ─── Pages ───────────────────────────────────────────────────────────────
  const page = (slug: string, title: string, layout: unknown[]) =>
    payload.create({
      ...base,
      collection: 'pages',
      data: { title, slug, layout: layout as never, _status: 'published' },
    });

  const menu = await page('menu', 'Menu', menuLayout());

  const order = await page(
    'order',
    'Order',
    orderLayout(pageLink(menu.id, 'Not sure yet? See our menu')),
  );

  const about = await page(
    'about',
    'About',
    await aboutLayout(upload, {
      orderOnline: pageLink(order.id, 'Order online', 'primary'),
      menu: pageLink(menu.id, 'See the menu', 'outline'),
    }),
  );

  const catering = await page('catering', 'Catering', await cateringLayout(upload));
  const giftCards = await page('gift-cards', 'Gift Cards', giftCardLayout);
  const contact = await page(
    'contact',
    'Contact',
    await contactLayout(upload, { catering: pageLink(catering.id, 'Request a catering quote') }),
  );

  const orderNow = pageLink(order.id, 'Order now');

  const pages = {
    menu: menu.id,
    order: order.id,
    about: about.id,
    catering: catering.id,
    giftCards: giftCards.id,
    contact: contact.id,
  };
  await page('home', 'Home', await homeLayout(upload, pages, (name) => itemIds[name] as number));

  // Page titles stay English (locale fallback): saving a page in `id` validates every required
  // localized block field, which only an editor translating the page can fill in.

  // ─── Globals ─────────────────────────────────────────────────────────────
  await payload.updateGlobal({
    ...base,
    slug: 'site-settings',
    data: {
      siteName: 'Sandpiper',
      tagline: 'Breakfast, lunch & Lavazza coffee on South Street',
      email: 'hello@sandpiper.cafe',
      phone: '(267) 858-6183',
      address: '1640 South St\nPhiladelphia, PA',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=1640+South+St+Philadelphia+PA',
      hours: [{ days: 'Open daily', time: '7am – 4pm' }],
      socials: [{ platform: 'instagram', url: 'https://www.instagram.com/sandpiper.philly/' }],
      announcementEnabled: false,
    },
  });

  await payload.updateGlobal({
    ...base,
    slug: 'header',
    data: {
      navItems: headerNavItems(pages),
      cta: { ...orderNow, appearance: 'primary' },
      ctaBadge: '~15 MIN',
      infoBar: [],
      ticker: [],
      contactHeading: 'Come say hi',
      promo: { eyebrow: 'Hungry?', heading: 'Skip the line. Ready in ~15 min.', link: orderNow },
    },
  });

  await payload.updateGlobal({
    ...base,
    slug: 'footer',
    data: {
      ...footerContent(pages),
    },
  });
}

// `npm run seed` authenticates with SEED_SECRET, so a fresh DB (no users yet) can be seeded.
// Unset SEED_SECRET disables this path; only a signed-in admin session works then.
function hasSeedSecret(req: PayloadRequest) {
  const secret = process.env.SEED_SECRET;
  const given = req.headers.get('authorization')?.replace(/^Bearer /, '');
  if (!secret || secret.length < 32 || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const seedEndpoint: Endpoint = {
  path: '/seed',
  method: 'post',
  handler: async (req) => {
    if (!req.user && !hasSeedSecret(req)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const existing = await req.payload.count({ collection: 'pages', overrideAccess: true });
    if (existing.totalDocs > 0) {
      return Response.json(
        { error: 'Content already exists — seeding only runs on an empty site.' },
        { status: 409 },
      );
    }

    try {
      await seed(req.payload, req);
      return Response.json({ ok: true });
    } catch (error) {
      req.payload.logger.error({ err: error, msg: 'Seeding failed' });
      return Response.json({ error: 'Seeding failed — see server logs.' }, { status: 500 });
    }
  },
};
