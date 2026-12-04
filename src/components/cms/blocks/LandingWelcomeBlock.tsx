import { cn } from '@/lib/cn';
import type { LandingWelcomeBlock as LandingWelcomeBlockData } from '@/payload-types';
import { toImage } from '@/services/cms.mappers';

import { CmsImage } from '../CmsImage';
import { lines } from '../home/primitives';

const TONE = {
  lead: 'font-medium',
  body: 'font-normal',
  closing: 'text-cobalt-deep font-semibold',
} as const;

/** Intro copy over the storefront photo, faded into cream; the double cobalt rule closes it. */
export function LandingWelcomeBlock({ block }: { block: LandingWelcomeBlockData }) {
  const heading = lines(block.heading);
  const paragraphs = (block.paragraphs ?? []).filter((p) => p.text?.trim());
  const background = toImage(block.background, 'hero');

  return (
    <section>
      <div className="bg-cream relative overflow-hidden py-16 lg:py-28">
        {background && (
          <>
            <CmsImage
              image={background}
              sizes="100vw"
              className="opacity-[0.26] lg:opacity-[0.32]"
            />
            <div
              aria-hidden="true"
              className="from-cream/50 to-cream/20 lg:from-cream/60 lg:via-cream/30 lg:to-cream/0 absolute inset-0 bg-linear-to-b lg:bg-linear-to-r lg:via-60%"
            />
          </>
        )}

        <div className="container-v2 relative flex flex-col gap-5 lg:gap-8">
          {heading.length > 0 && (
            <h2 className="font-headline text-navy text-[min(8.7vw,36px)] leading-[1.08] font-extrabold tracking-[-0.025em] lg:text-[min(4.45vw,64px)] lg:tracking-[-0.023em]">
              {heading.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>
          )}
          {paragraphs.length > 0 && (
            <div className="font-body text-navy flex max-w-[780px] flex-col gap-3.5 text-[15px] leading-[1.6] lg:gap-5 lg:text-lg">
              {paragraphs.map((p, i) => (
                <p key={p.id ?? i} className={cn(TONE[p.tone ?? 'body'])}>
                  {p.text}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>

      <div aria-hidden="true" className="flex flex-col gap-1 pb-1">
        <span className="bg-cobalt h-2" />
        <span className="bg-cobalt h-0.5" />
      </div>
    </section>
  );
}

LandingWelcomeBlock.displayName = 'LandingWelcomeBlock';
