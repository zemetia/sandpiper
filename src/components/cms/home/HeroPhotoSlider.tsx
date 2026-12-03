'use client';

import { Pause, Play } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

import { useReducedMotion } from '@/hooks';
import { cn } from '@/lib/cn';
import type { ImageVO } from '@/types/value-objects';

import { CmsImage } from '../CmsImage';

export interface HeroPhotoSliderProps {
  slides: { left: ImageVO | null; right: ImageVO | null }[];
  /** Seconds per pair; 0 disables autoplay. */
  interval: number;
  priority?: boolean;
  labels: { region: string; goToSlide: string; pause: string; play: string };
}

/**
 * Photo pairs that slide in from the right, one after another. Only the outgoing and incoming
 * pairs animate; the rest wait off-screen on the right, so the loop never sweeps back across.
 * Autoplay pauses on hover/focus, honours reduced motion and has a pause button.
 */
export function HeroPhotoSlider({ slides, interval, priority, labels }: HeroPhotoSliderProps) {
  const count = slides.length;
  const [{ active, prev }, setState] = useState({ active: 0, prev: -1 });
  const reducedMotion = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const [held, setHeld] = useState(false);
  const playing = interval > 0 && count > 1 && (choice ?? !reducedMotion);

  const go = useCallback(
    (i: number) =>
      setState((s) =>
        i === s.active ? s : { active: ((i % count) + count) % count, prev: s.active },
      ),
    [count],
  );

  useEffect(() => {
    if (!playing || held) return;
    const id = window.setTimeout(() => go(active + 1), interval * 1000);
    return () => window.clearTimeout(id);
  }, [playing, held, active, interval, go]);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={labels.region}
      className="absolute inset-0"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
    >
      {slides.map((slide, i) => {
        const offset = i === active ? '0%' : i === prev ? '-100%' : '100%';
        const moving = i === active || i === prev;
        return (
          <div
            key={i}
            aria-hidden={i !== active}
            className={cn(
              'absolute inset-0 ease-[cubic-bezier(0.65,0,0.35,1)]',
              moving && !reducedMotion
                ? 'transition-transform duration-[900ms]'
                : 'transition-none',
              !moving && 'invisible',
            )}
            style={{ transform: `translateX(${offset})` }}
          >
            {/* Phones: right photo fills; desktop: left | right with an 8px seam. */}
            <div className="absolute inset-0 overflow-hidden lg:right-[calc(50%+4px)]">
              <SlidePhoto
                image={slide.right}
                sizes="100vw"
                priority={priority && i === 0}
                loading="eager"
                active={i === active}
                className="lg:hidden"
              />
              <SlidePhoto
                image={slide.left}
                sizes="50vw"
                priority={priority && i === 0}
                loading="eager"
                active={i === active}
                className="max-lg:hidden"
              />
            </div>
            <div className="absolute inset-y-0 right-0 left-[calc(50%+4px)] overflow-hidden max-lg:hidden">
              <SlidePhoto
                image={slide.right}
                sizes="50vw"
                priority={priority && i === 0}
                loading="eager"
                active={i === active}
              />
            </div>
            {slide.left && (
              <div className="border-cream absolute top-10 right-7 h-[150px] w-[132px] rotate-6 overflow-hidden rounded-lg border-4 lg:hidden">
                <CmsImage
                  image={slide.left}
                  sizes="132px"
                  priority={priority && i === 0}
                  loading="eager"
                />
              </div>
            )}
          </div>
        );
      })}

      <div
        aria-hidden="true"
        className="to-shade/90 lg:to-shade/85 pointer-events-none absolute inset-0 bg-linear-to-b from-transparent from-20% to-85% lg:from-30% lg:to-100%"
      />

      {count > 1 && (
        <div
          className="container-v2 absolute inset-x-0 bottom-6 z-10 flex items-center gap-2 lg:bottom-10"
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={labels.goToSlide.replace('{n}', String(i + 1))}
              aria-current={i === active}
              onClick={() => go(i)}
              className="grid h-6 place-items-center"
            >
              <span
                className={cn(
                  'block h-1.5 rounded-full transition-[width,background-color] duration-300',
                  i === active ? 'bg-butter w-8' : 'bg-cream/50 hover:bg-cream/80 w-3',
                )}
              />
            </button>
          ))}
          {interval > 0 && (
            <button
              type="button"
              aria-label={playing ? labels.pause : labels.play}
              onClick={() => setChoice(!playing)}
              className="text-cream/80 hover:text-cream ml-1 grid size-6 place-items-center"
            >
              {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/** A photo that eases out of a slight zoom while its pair is on screen. */
function SlidePhoto({
  image,
  sizes,
  priority,
  loading,
  active,
  className,
}: {
  image: ImageVO | null;
  sizes: string;
  priority?: boolean;
  loading?: 'eager' | 'lazy';
  active: boolean;
  className?: string;
}) {
  return (
    <CmsImage
      image={image}
      sizes={sizes}
      priority={priority}
      loading={loading}
      className={cn(
        'transition-[scale] duration-[7000ms] ease-out motion-reduce:transition-none',
        active ? 'scale-100' : 'scale-[1.08]',
        className,
      )}
    />
  );
}

HeroPhotoSlider.displayName = 'HeroPhotoSlider';
