import { copy } from '@/config/copy';
import type { LandingHeroBlock as LandingHeroBlockData } from '@/payload-types';
import { toImage, toLink } from '@/services/cms.mappers';

import { HeroPhotoSlider } from '../home/HeroPhotoSlider';
import { lines, V2Button } from '../home/primitives';

/**
 * Desktop: photo pairs side by side under a navy shade, sliding one pair after another, with the
 * copy fixed along the bottom. Phones: the right photo fills the hero, the left one is a tilted print.
 */
export function LandingHeroBlock({
  block,
  isFirst,
}: {
  block: LandingHeroBlockData;
  isFirst?: boolean;
}) {
  const slides = (block.slides ?? []).map((s) => ({
    left: toImage(s.photoLeft, 'hero'),
    right: toImage(s.photoRight, 'hero'),
  }));
  const link = toLink(block.link);
  const headline = lines(block.headline);

  return (
    <section>
      <div className="bg-cream-warm relative h-[min(155vw,640px)] overflow-hidden lg:h-[min(52.8vw,760px)]">
        <HeroPhotoSlider
          slides={slides}
          interval={block.autoplay ?? 6}
          priority={isFirst}
          labels={{
            region: copy.hero.slides,
            goToSlide: copy.hero.goToSlide,
            pause: copy.hero.pause,
            play: copy.hero.play,
          }}
        />

        <div className="container-v2 absolute inset-x-0 bottom-[63px] lg:bottom-[min(8vw,115px)]">
          {block.eyebrow && (
            <p className="font-body text-butter text-xs leading-4 font-semibold tracking-[0.18em] uppercase lg:text-sm lg:leading-[19px]">
              {block.eyebrow}
            </p>
          )}
          <div className="mt-[18px] flex flex-col gap-6 lg:mt-7 lg:flex-row lg:items-end lg:justify-between">
            {headline.length > 0 && (
              <h1 className="font-headline text-cream text-[min(12.2vw,50px)] leading-[0.96] font-extrabold tracking-[-0.035em] lg:text-[min(7.2vw,104px)] lg:leading-[0.95] lg:tracking-[-0.04em]">
                {headline.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h1>
            )}
            {(link || block.info) && (
              <div className="flex shrink-0 flex-col items-start gap-3.5 lg:items-end lg:gap-4 lg:pb-3">
                {link && <V2Button link={link} />}
                {block.info && (
                  <p className="font-body text-cream text-[15px] leading-5">{block.info}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="flex flex-col gap-1 pb-1">
        <span className="bg-cobalt h-2" />
        <span className="bg-cobalt h-0.5" />
      </div>
    </section>
  );
}

LandingHeroBlock.displayName = 'LandingHeroBlock';
