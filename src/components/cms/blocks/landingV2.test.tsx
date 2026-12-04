import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type {
  LandingFavoritesBlock as FavoritesData,
  LandingHeroBlock as HeroData,
  LandingSocialBlock as SocialData,
  LandingWelcomeBlock as WelcomeData,
  Media,
  MenuItem,
  Page,
} from '@/payload-types';

import { LandingFavoritesBlock } from './LandingFavoritesBlock';
import { LandingHeroBlock } from './LandingHeroBlock';
import { LandingSocialBlock } from './LandingSocialBlock';
import { LandingWelcomeBlock } from './LandingWelcomeBlock';

vi.mock('@/hooks', () => ({ useReducedMotion: () => false }));

vi.mock('../CmsImage', () => ({
  CmsImage: ({ image }: { image: { url: string; alt: string } | null }) =>
    image ? <span role="img" aria-label={image.alt} /> : null,
}));

const orderPage = { id: 2, slug: 'order', title: 'Order', updatedAt: '', createdAt: '' } as Page;
const media = (name: string) =>
  ({ id: 1, alt: name, url: `/api/media/file/${name}.webp`, width: 400, height: 400 }) as Media;
const menuItem = (name: string, description: string | null) =>
  ({ id: 7, name, description, price: 9, image: media(name) }) as MenuItem;

describe('LandingHeroBlock', () => {
  it('renders the headline lines, button and info line', () => {
    const block: HeroData = {
      blockType: 'landingHero',
      eyebrow: 'BREAKFAST · LUNCH',
      headline: 'Good mornings\non South St.',
      slides: [
        { photoLeft: media('bec'), photoRight: media('pancakes') },
        { photoLeft: media('waffle'), photoRight: media('thanksgiving') },
      ],
      autoplay: 0,
      link: { type: 'reference', reference: orderPage, label: 'order ahead' },
      info: 'Open daily 7am – 4pm',
    };
    render(<LandingHeroBlock block={block} isFirst />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Good morningson South St.',
    );
    expect(screen.getByRole('link', { name: 'order ahead' })).toHaveAttribute('href', '/order');
    expect(screen.getByText('Open daily 7am – 4pm')).toBeInTheDocument();
    // Desktop pairs the photos (2 slides); phones give each photo its own slide (4).
    expect(screen.getAllByRole('button', { name: 'Show slide 2' })).toHaveLength(2);
    expect(screen.getAllByRole('button', { name: 'Show slide 4' })).toHaveLength(1);
  });
});

describe('LandingWelcomeBlock', () => {
  it('renders the heading lines, every paragraph and the background photo', () => {
    const block: WelcomeData = {
      blockType: 'landingWelcome',
      heading: 'Welcome to\nSandpiper Cafe',
      paragraphs: [
        { tone: 'lead', text: 'Family-owned.' },
        { tone: 'body', text: '  ' },
        { tone: 'closing', text: 'Good food, great coffee.' },
      ],
      background: media('storefront'),
    };
    render(<LandingWelcomeBlock block={block} />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Welcome toSandpiper Cafe');
    expect(screen.getByText('Family-owned.')).toBeInTheDocument();
    expect(screen.getByText('Good food, great coffee.')).toHaveClass('text-cobalt-deep');
    expect(screen.getAllByRole('paragraph')).toHaveLength(2);
    expect(screen.getByRole('img', { name: 'storefront' })).toBeInTheDocument();
  });
});

describe('LandingFavoritesBlock', () => {
  it('uses the override title/description and falls back to the menu item', () => {
    const block: FavoritesData = {
      blockType: 'landingFavorites',
      heading: 'Customer favorites',
      dishes: [
        { menuItem: menuItem('Classic Breakfast', 'Two eggs'), tag: 'House favorite' },
        {
          menuItem: menuItem('Grilled Muffin with Butter', null),
          title: 'Grilled Muffin',
          description: 'Crisp edges',
        },
      ],
    };
    render(<LandingFavoritesBlock block={block} />);
    expect(screen.getByRole('heading', { name: 'Classic Breakfast' })).toBeInTheDocument();
    expect(screen.getByText('Two eggs')).toBeInTheDocument();
    expect(screen.getByText('House favorite')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Grilled Muffin' })).toBeInTheDocument();
    expect(screen.getByText('Crisp edges')).toBeInTheDocument();
  });
});

describe('LandingSocialBlock', () => {
  it('shows stat pills only where set and the follow card link', () => {
    const block: SocialData = {
      blockType: 'landingSocial',
      heading: 'Follow and tag us on\ninstagram!',
      photos: [
        { image: media('foil'), platform: 'instagram', stat: '412K views' },
        { image: media('neon') },
      ],
      follow: {
        platform: 'instagram',
        name: 'Instagram',
        handle: '@sandpiper.philly',
        link: { type: 'custom', url: 'https://instagram.com/x', label: 'Follow', newTab: true },
      },
    };
    render(<LandingSocialBlock block={block} />);
    expect(screen.getAllByRole('img')).toHaveLength(2);
    expect(screen.getByText('412K views')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Follow' })).toHaveAttribute(
      'href',
      'https://instagram.com/x',
    );
  });
});
