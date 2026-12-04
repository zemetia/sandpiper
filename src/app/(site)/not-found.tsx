import { ArrowRight, Coffee, Croissant, EggFried, Sparkle, Sparkles } from 'lucide-react';
import type { Metadata, Route } from 'next';
import Link from 'next/link';

import { copy } from '@/config/copy';
import { V2Button } from '@/components/cms/home/primitives';
import { Logo } from '@/components/shared/Logo';

export const metadata: Metadata = {
  title: copy.notFound.title,
  robots: { index: false, follow: true },
};

const t = copy.notFound;

export default function NotFound() {
  return (
    <section className="bg-butter relative overflow-hidden">
      {/* Light, asymmetric doodles — same vocabulary as the landing page. */}
      <div aria-hidden="true" className="text-cobalt pointer-events-none absolute inset-0">
        <Croissant
          className="absolute top-[12%] left-[7%] size-14 -rotate-12 opacity-30 lg:size-20"
          strokeWidth={2}
        />
        <Sparkle
          className="absolute top-[30%] left-[22%] size-6 opacity-80 max-lg:hidden"
          strokeWidth={1.8}
        />
        <Sparkles
          className="absolute top-[7%] right-[10%] size-7 rotate-6 opacity-80 lg:top-[16%] lg:right-[12%] lg:size-9"
          strokeWidth={1.8}
        />
        <Coffee
          className="absolute right-[6%] bottom-[3%] size-14 rotate-12 opacity-30 lg:bottom-[14%] lg:size-20"
          strokeWidth={2}
        />
        <EggFried
          className="absolute bottom-[10%] left-[12%] size-10 -rotate-6 opacity-30 max-lg:hidden"
          strokeWidth={2}
        />
      </div>

      <div className="container-v2 relative flex min-h-[min(78vh,760px)] flex-col items-center justify-center py-20 text-center lg:py-28">
        <p className="font-body text-navy text-[13px] leading-[17px] font-semibold tracking-[0.18em] uppercase">
          {t.eyebrow}
        </p>

        <p
          aria-hidden="true"
          className="font-headline text-cobalt mt-4 flex items-center gap-[0.04em] text-[min(38vw,220px)] leading-none font-extrabold tracking-[-0.06em] lg:text-[260px]"
        >
          <span>4</span>
          <Logo
            variant="badge"
            className="border-cobalt bg-butter size-[0.82em] -rotate-12 rounded-full border-[0.025em]"
          />
          <span>4</span>
        </p>

        <h1 className="font-headline text-cobalt mt-6 max-w-[14ch] text-[min(9.5vw,44px)] leading-[1.05] font-extrabold tracking-[-0.035em] lg:max-w-none lg:text-[56px]">
          {t.heading}
        </h1>
        <p className="font-body text-navy mt-4 max-w-md text-base leading-6 lg:text-lg">{t.body}</p>

        <div className="mt-9 flex flex-col items-center gap-5 sm:flex-row sm:gap-7">
          <V2Button
            link={{ href: '/', label: t.home, newTab: false, appearance: 'primary' }}
            tone="deep"
            size="md"
          />
          <Link
            href={'/menu' as Route}
            className="font-body text-navy group border-navy inline-flex items-center gap-2 border-b-[1.5px] pb-1 text-base leading-[21px] font-semibold"
          >
            {t.menu}
            <ArrowRight
              aria-hidden="true"
              className="size-[18px] transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </Link>
        </div>

        <nav
          aria-label={t.quick}
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5"
        >
          <span className="font-body text-navy/70 mr-1 text-sm">{t.quick}</span>
          {t.links.map((l) => (
            <Link
              key={l.href}
              href={l.href as Route}
              className="font-body border-cobalt/25 text-cobalt hover:bg-cobalt hover:text-butter bg-cream/60 rounded-full border px-4 py-2 text-sm font-semibold transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
