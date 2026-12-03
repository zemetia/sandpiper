import { ArrowUpRight } from 'lucide-react';
import type { CSSProperties } from 'react';

import { cn } from '@/lib/cn';
import type { LandingSocialBlock as LandingSocialBlockData } from '@/payload-types';
import { toImage, toLink } from '@/services/cms.mappers';
import { BrandIcon } from '@/components/shared/Icons';

import { CmsImage } from '../CmsImage';
import { LinkTo } from '../LinkTo';
import { lines, V2Eyebrow } from '../home/primitives';

/** Photo slots per column (desktop: 4 columns of 316px; phones keep the first two columns). */
const COLUMNS = [[0], [1, 2], [3, 4], [5, 6]] as const;
/** Width / height of each slot — desktop on the 316px column, phones on the 181px one. */
const DESKTOP_RATIO = ['316/520', '316/252', '316/252', '316/300', '316/204', '316/252', '316/252'];
const MOBILE_RATIO = ['181/350', '181/170', '181/170'];

export function LandingSocialBlock({ block }: { block: LandingSocialBlockData }) {
  const photos = (block.photos ?? []).map((p) => ({
    id: p.id ?? '',
    image: toImage(p.image),
    platform: p.platform ?? null,
    stat: p.stat?.trim() || null,
  }));
  const heading = lines(block.heading);
  const follow = block.follow;
  const followLink = toLink(follow?.link);
  const platform = follow?.platform ?? 'instagram';

  return (
    <section className="bg-cobalt-deep pt-16 pb-[72px] lg:py-28">
      <div className="container-v2 flex flex-col gap-8 lg:gap-12">
        <div className="flex flex-col gap-3.5">
          {block.eyebrow && <V2Eyebrow className="text-butter">{block.eyebrow}</V2Eyebrow>}
          {heading.length > 0 && (
            <h2 className="font-headline text-cream text-[min(8.3vw,34px)] leading-none font-extrabold tracking-[-0.035em] lg:text-[min(3.9vw,56px)]">
              {heading.map((line, i) => (
                <span key={i} className="lg:block">
                  {line}{' '}
                </span>
              ))}
            </h2>
          )}
        </div>

        {photos.length > 0 && (
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
            {COLUMNS.map((slots, c) => (
              <ul
                key={c}
                className={cn('flex flex-col gap-2.5 lg:gap-4', c > 1 && 'max-lg:hidden')}
              >
                {slots.map((slot) => {
                  const p = photos[slot];
                  if (!p) return null;
                  return (
                    <li
                      key={p.id || slot}
                      className="relative aspect-(--m) overflow-hidden rounded-xl lg:aspect-(--d)"
                      style={
                        {
                          '--d': DESKTOP_RATIO[slot],
                          '--m': MOBILE_RATIO[slot] ?? DESKTOP_RATIO[slot],
                        } as CSSProperties
                      }
                    >
                      <CmsImage image={p.image} sizes="(min-width: 1024px) 22vw, 45vw" />
                      {p.stat && (
                        <span className="bg-cream/95 text-cobalt-deep font-body absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] leading-[17px] font-semibold backdrop-blur-sm">
                          {p.platform && <BrandIcon name={p.platform} className="size-[18px]" />}
                          {p.stat}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        )}

        {(follow?.name || follow?.handle || followLink) && (
          <div className="bg-butter border-cream/20 flex items-center gap-3 rounded-2xl border p-4 lg:w-[480px] lg:gap-4 lg:p-6">
            <span className="bg-cobalt-deep text-butter grid size-11 shrink-0 place-items-center rounded-full lg:size-14">
              <BrandIcon name={platform} className="size-7" />
            </span>
            <div className="text-cobalt-deep min-w-0 flex-1">
              {follow?.name && (
                <p className="font-headline text-xl leading-[26px] font-extrabold tracking-[-0.02em]">
                  {follow.name}
                </p>
              )}
              {follow?.handle && (
                <p className="font-body truncate text-[15px] leading-5 opacity-75">
                  {follow.handle}
                </p>
              )}
            </div>
            {followLink && (
              <LinkTo
                link={followLink}
                className="bg-cobalt-deep text-butter font-body hover:bg-navy inline-flex shrink-0 items-center gap-1.5 rounded-full px-5 py-3 text-sm leading-[19px] font-semibold transition-colors"
              >
                {followLink.label}
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
              </LinkTo>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

LandingSocialBlock.displayName = 'LandingSocialBlock';
