import {
  ArrowRight,
  Coffee,
  Croissant,
  CupSoda,
  EggFried,
  Sandwich,
  Sparkle,
  Sparkles,
  Utensils,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CSSProperties } from 'react';

import { cn } from '@/lib/cn';
import type { LandingFavoritesBlock as LandingFavoritesBlockData, MenuItem } from '@/payload-types';
import { populated, toImage, toLink } from '@/services/cms.mappers';

import { CmsImage } from '../CmsImage';
import { LinkTo } from '../LinkTo';
import { V2Eyebrow } from '../home/primitives';

/** Line doodles on the 1440 artboard: x from the left, y from the top (or bottom), size, tilt. */
type Doodle = {
  Icon: LucideIcon;
  x: number;
  y: number;
  fromBottom?: boolean;
  size: number;
  rotate: number;
  opacity: number;
  stroke?: number;
};

const DESKTOP: Doodle[] = [
  { Icon: Croissant, x: 263, y: 180, size: 82, rotate: -18, opacity: 0.35 },
  { Icon: Sparkle, x: 348, y: 112, size: 32, rotate: -8, opacity: 0.9, stroke: 1.9 },
  { Icon: Sparkles, x: 1072, y: 158, size: 36, rotate: 10, opacity: 0.9, stroke: 1.9 },
  { Icon: Sandwich, x: 1262, y: 208, size: 94, rotate: 16, opacity: 0.35 },
  { Icon: CupSoda, x: 81, y: 56, fromBottom: true, size: 95, rotate: 20, opacity: 0.3 },
  { Icon: Utensils, x: 455, y: 114, fromBottom: true, size: 72, rotate: 59, opacity: 0.3 },
  { Icon: Utensils, x: 1300, y: 99, fromBottom: true, size: 72, rotate: -15, opacity: 0.3 },
];

const MOBILE: Doodle[] = [
  { Icon: Sparkle, x: 18, y: 110, size: 22, rotate: 0, opacity: 0.9 },
  { Icon: Sparkles, x: 374, y: 110, size: 24, rotate: 0, opacity: 0.9 },
  { Icon: CupSoda, x: 24, y: 21, fromBottom: true, size: 46, rotate: 8, opacity: 0.3, stroke: 1.6 },
  {
    Icon: Utensils,
    x: 342,
    y: 21,
    fromBottom: true,
    size: 46,
    rotate: -10,
    opacity: 0.3,
    stroke: 1.6,
  },
];

const vw = (px: number) => `min(${((px / 1440) * 100).toFixed(2)}vw, ${px}px)`;

function Doodles({ items, mobile }: { items: Doodle[]; mobile?: boolean }) {
  return items.map(({ Icon, x, y, fromBottom, size, rotate, opacity, stroke }, i) => (
    <Icon
      key={i}
      strokeWidth={stroke ?? 2.3}
      className={cn(
        'text-cobalt absolute size-(--s) rotate-(--r)',
        mobile ? 'lg:hidden' : 'max-lg:hidden',
      )}
      style={
        {
          left: mobile ? `${((x / 412) * 100).toFixed(1)}%` : `${((x / 1440) * 100).toFixed(2)}%`,
          [fromBottom ? 'bottom' : 'top']: mobile ? `${y}px` : vw(y),
          opacity,
          '--s': mobile ? `${size}px` : vw(size),
          '--r': `${rotate}deg`,
        } as CSSProperties
      }
    />
  ));
}

export function LandingFavoritesBlock({ block }: { block: LandingFavoritesBlockData }) {
  const dishes = (block.dishes ?? [])
    .map((d) => {
      const item = populated<MenuItem>(d.menuItem);
      if (!item) return null;
      return {
        id: d.id ?? String(item.id),
        name: d.title?.trim() || item.name,
        description: d.description?.trim() || item.description || null,
        tag: d.tag?.trim() || null,
        image: toImage(d.image, 'card') ?? toImage(item.image, 'card'),
      };
    })
    .filter((d) => d !== null);
  const menuLink = toLink(block.menuLink);

  return (
    <section className="bg-butter relative overflow-hidden pt-16 pb-[72px] lg:pt-28 lg:pb-[120px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="relative mx-auto h-full max-w-[1440px]">
          <Doodles items={DESKTOP} />
          <Doodles items={MOBILE} mobile />
          {/* Badges by the heading: a cream cup and a cobalt egg. */}
          <span className="bg-cream border-cobalt text-cobalt absolute top-6 -left-3 grid size-[82px] -rotate-8 place-items-center rounded-full border-2 lg:top-[min(5.1vw,74px)] lg:left-[8.2%] lg:size-[min(7.2vw,104px)] lg:-rotate-14">
            <Coffee className="size-[46%]" strokeWidth={1.6} />
          </span>
          <span className="bg-cobalt text-butter absolute top-[22px] right-[-4px] grid size-[72px] rotate-10 place-items-center rounded-full lg:top-[min(8.2vw,118px)] lg:right-[9.9%] lg:size-[min(6.4vw,92px)] lg:rotate-12">
            <EggFried className="size-1/2" strokeWidth={1.7} />
          </span>
        </div>
      </div>

      <div className="relative flex flex-col items-center gap-7 lg:gap-12">
        <div className="container-v2 flex flex-col items-center gap-4 text-center">
          {block.eyebrow && <V2Eyebrow className="text-navy">{block.eyebrow}</V2Eyebrow>}
          {block.heading && (
            <h2 className="font-headline text-cobalt text-[min(8.7vw,36px)] leading-[1.08] font-extrabold tracking-[-0.03em] lg:text-[min(5vw,72px)] lg:leading-[1.3] lg:tracking-[-0.035em]">
              {block.heading}
            </h2>
          )}
        </div>

        {dishes.length > 0 && (
          <ul className="no-scrollbar flex w-full snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 max-lg:scroll-px-5 lg:mx-auto lg:grid lg:max-w-[1440px] lg:snap-none lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-[clamp(1.25rem,4.45vw,4rem)]">
            {dishes.map((d, i) => (
              <li
                key={d.id}
                className="flex w-[290px] shrink-0 snap-start flex-col gap-3.5 lg:w-auto lg:gap-5"
              >
                <div className="relative h-[300px] overflow-hidden rounded-[4px] lg:aspect-[416/360] lg:h-auto">
                  <CmsImage
                    image={d.image}
                    sizes="(min-width: 1024px) 30vw, 290px"
                    priority={i === 0}
                  />
                  {d.tag && (
                    <span className="bg-cream text-navy font-body absolute top-3.5 left-3.5 rounded-full px-3 py-1.5 text-[13px] leading-[17px] font-semibold">
                      {d.tag}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-headline text-cobalt text-[21px] leading-7 font-extrabold tracking-[-0.02em] lg:text-2xl lg:leading-8">
                    {d.name}
                  </h3>
                  {d.description && (
                    <p className="font-body text-navy text-base leading-6">{d.description}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}

        {menuLink && (
          <LinkTo
            link={menuLink}
            className="font-body text-navy group border-navy inline-flex items-center gap-2 border-b-[1.5px] pb-1 text-base leading-[21px] font-semibold"
          >
            {menuLink.label}
            <ArrowRight
              aria-hidden="true"
              className="size-[18px] transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </LinkTo>
        )}
      </div>
    </section>
  );
}

LandingFavoritesBlock.displayName = 'LandingFavoritesBlock';
