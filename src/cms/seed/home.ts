import { sitePhotos } from './content';
import type { SitePhoto } from './content';

/**
 * Landing v2 content (home page, header nav, footer) — shared by the seed and by
 * `scripts/sync-landing.ts`, which applies it to a database that already has content.
 */

type Appearance = 'primary' | 'outline' | 'link';
export type Upload = (
  file: string,
  alt: string,
  focal?: { focalX: number; focalY: number },
) => Promise<number>;
export type PageIds = Record<
  'menu' | 'order' | 'about' | 'catering' | 'giftCards' | 'contact',
  number
>;

export const pageLink = (id: number, label: string, appearance?: Appearance) => ({
  type: 'reference' as const,
  reference: id,
  label,
  ...(appearance ? { appearance } : {}),
});
export const urlLink = (url: string, label: string, newTab = false) => ({
  type: 'custom' as const,
  url,
  label,
  newTab,
});
const ref = (id: number, label: string) => ({ link: pageLink(id, label) });

export async function homeLayout(upload: Upload, pages: PageIds, item: (name: string) => number) {
  const photo = (key: SitePhoto) => {
    const p = sitePhotos[key];
    return upload(
      p.file,
      p.alt,
      'focalX' in p ? { focalX: p.focalX, focalY: p.focalY } : undefined,
    );
  };
  return [
    {
      blockType: 'landingHero',
      eyebrow: 'BREAKFAST · LUNCH · LAVAZZA COFFEE',
      headline: 'Good mornings\non South St.',
      slides: [
        {
          photoLeft: await upload('the-bec.webp', 'The BEC'),
          photoRight: await upload('buttermilk-pancakes.webp', 'Buttermilk Pancakes'),
        },
        {
          photoLeft: await upload('waffle.webp', 'Waffle'),
          photoRight: await upload('the-thanksgiving.webp', 'The Thanksgiving'),
        },
        {
          photoLeft: await upload('pastrami-egg-and-cheese.webp', 'Pastrami Egg & Cheese'),
          photoRight: await upload('classic-breakfast.webp', 'Classic Breakfast'),
        },
        {
          photoLeft: await upload('lox-bagel.webp', 'Lox Bagel'),
          photoRight: await upload('eggs-and-cheese-sandwich.webp', 'Eggs & Cheese Sandwich'),
        },
      ],
      autoplay: 6,
      link: pageLink(pages.order, 'order ahead'),
      info: 'Open daily 7am – 4pm · 1640 South St',
    },
    {
      blockType: 'landingWelcome',
      heading: 'Welcome to\nSandpiper Cafe',
      paragraphs: [
        {
          tone: 'lead',
          text: 'Sandpiper Cafe is a family-owned, fast-casual breakfast and coffee shop located in the heart of Philadelphia’s Rittenhouse Square neighborhood.',
        },
        {
          tone: 'body',
          text: 'Built on the belief that everyone deserves something better, serving freshly brewed Lavazza coffee and handcrafted espresso drinks, delicious American-style breakfast and lunch, made fresh to order and prepared just the way you like them. Everything is prepared with care to make your experience a little more special.',
        },
        {
          tone: 'body',
          text: 'Whether you’re starting your morning, enjoying brunch, grabbing a quick bite, or stopping by for great coffee, we’re here to make your day a little better.',
        },
        {
          tone: 'closing',
          text: 'Good food, great coffee, and a warm welcome — that’s Sandpiper Cafe.',
        },
      ],
      background: await photo('storefront'),
    },
    {
      blockType: 'landingFavorites',
      eyebrow: 'ON THE MENU',
      heading: 'Customer favorites',
      dishes: [
        { menuItem: item('Classic Breakfast'), tag: 'House favorite' },
        {
          menuItem: item('Grilled Muffin with Butter'),
          title: 'Grilled Muffin',
          description:
            'Your choice of muffin sliced in half and grilled until golden and crisp around the edges with melted butter',
        },
        { menuItem: item('Meat Eggs & Cheese') },
      ],
      menuLink: pageLink(pages.menu, 'See full menu'),
    },
    {
      blockType: 'landingSocial',
      eyebrow: '#SANDPIPERPHILLY',
      heading: 'Follow and tag us on\ninstagram!',
      photos: [
        { image: await photo('gramFoil'), platform: 'instagram', stat: '412K views' },
        { image: await photo('lattes'), platform: 'tiktok', stat: '1.2M plays' },
        { image: await photo('neonSign') },
        { image: await photo('burrito'), platform: 'facebook', stat: '860 likes' },
        { image: await upload('blueberry-matcha.webp', 'Iced blueberry matcha') },
        { image: await photo('mural') },
        { image: await photo('gramHand'), platform: 'instagram', stat: '412K views' },
      ],
      follow: {
        platform: 'instagram',
        name: 'Instagram',
        handle: '@sandpiper.philly',
        link: urlLink('https://www.instagram.com/sandpiper.philly/', 'Follow', true),
      },
    },
  ];
}

export const headerNavItems = (pages: PageIds) => [
  { ...ref(pages.menu, 'Menu'), icon: 'menu' as const },
  { ...ref(pages.about, 'About'), icon: 'info' as const },
  { ...ref(pages.catering, 'Catering'), icon: 'cloche' as const },
  { ...ref(pages.giftCards, 'Gift Cards'), icon: 'gift' as const },
  { ...ref(pages.contact, 'Contact'), icon: 'mail' as const },
];

export const footerContent = (pages: PageIds) => ({
  blurb: 'Breakfast, lunch & good coffee on South Street.',
  cta: pageLink(pages.order, 'order ahead'),
  exploreHeading: 'Explore',
  visitHeading: 'Visit',
  navItems: [
    ref(pages.menu, 'Menu'),
    ref(pages.about, 'About'),
    ref(pages.catering, 'Catering'),
    ref(pages.giftCards, 'Gift Cards'),
    ref(pages.contact, 'Contact'),
  ],
  copyright: 'Sandpiper Cafe',
  note: null,
  wordmark: null,
  newsletterEnabled: false,
});
