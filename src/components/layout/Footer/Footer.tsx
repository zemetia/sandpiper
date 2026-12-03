import Link from 'next/link';
import { copy } from '@/config/copy';
import { cn } from '@/lib/cn';
import { LinkTo } from '@/components/cms/LinkTo';
import { V2Button } from '@/components/cms/home/primitives';
import { BrandIcon, isBrandIcon } from '@/components/shared/Icons';
import { Logo } from '@/components/shared/Logo';
import type { NavigationVO, SiteSettingsVO } from '@/types/value-objects';

import { NewsletterForm } from './NewsletterForm';
import type { NewsletterFormProps } from './NewsletterForm';

export interface FooterProps {
  settings: SiteSettingsVO;
  footer: NavigationVO['footer'];
  labels: {
    explore: string;
    visit: string;
    follow: string;
    chat: string;
    whatsapp: string;
    newsletter: NewsletterFormProps['labels'];
  };
  className?: string;
}

const heading = 'font-body text-butter text-xs leading-4 font-semibold tracking-[0.18em] uppercase';
const item = 'font-body text-cream text-[15px] leading-5';

export function Footer({ settings, footer, labels, className }: FooterProps) {
  const year = new Date().getFullYear();
  const socials = settings.socials.filter(
    (s): s is { platform: 'instagram' | 'tiktok' | 'facebook'; url: string } =>
      isBrandIcon(s.platform) && s.platform !== 'whatsapp',
  );
  const visit = [
    ...(settings.address?.split('\n') ?? []),
    ...(settings.phone ? [settings.phone] : []),
    ...settings.hours.map((h) => `${h.days} ${h.time}`),
  ];
  const tagline = footer.blurb ?? settings.tagline;
  const news = footer.newsletter;

  return (
    <footer className={cn('bg-cobalt border-butter border-t-[6px] lg:border-t-8', className)}>
      <div className="container-v2 flex flex-col gap-10 pt-14 pb-8 lg:gap-14 lg:pt-[88px] lg:pb-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
          <div className="flex flex-col items-start gap-[18px] lg:flex-1 lg:gap-5">
            <Link href="/" aria-label={settings.siteName}>
              <Logo
                className="text-butter h-[86px] w-auto lg:h-[min(15.3vw,220px)]"
                counterClassName="fill-cobalt"
              />
            </Link>
            {tagline && (
              <p className="font-headline text-cream max-w-[440px] text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[34px]">
                {tagline}
              </p>
            )}
            {footer.cta && <V2Button link={footer.cta} size="md" />}
          </div>

          <div className="grid grid-cols-2 gap-5 lg:contents">
            {visit.length > 0 && (
              <div className="flex flex-col gap-3 lg:w-[180px]">
                <h2 className={heading}>{footer.visitHeading ?? labels.visit}</h2>
                <address className="flex flex-col gap-3 not-italic">
                  {visit.map((line) => (
                    <p key={line} className={item}>
                      {line}
                    </p>
                  ))}
                </address>
              </div>
            )}
            {footer.items.length > 0 && (
              <nav
                aria-label={footer.exploreHeading ?? labels.explore}
                className="flex flex-col gap-3 lg:w-[180px]"
              >
                <h2 className={heading}>{footer.exploreHeading ?? labels.explore}</h2>
                <ul className="flex flex-col gap-3">
                  {footer.items.map((l) => (
                    <li key={l.href + l.label}>
                      <LinkTo
                        link={l}
                        className={cn(item, 'hover:text-butter block transition-colors')}
                      >
                        {l.label}
                      </LinkTo>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          {(socials.length > 0 || settings.whatsappUrl) && (
            <div className="flex flex-col items-start gap-3 lg:w-[180px]">
              {socials.length > 0 && (
                <>
                  <h2 className={heading}>{labels.follow}</h2>
                  <ul className="flex gap-2.5">
                    {socials.map((s) => (
                      <li key={s.platform}>
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={copy.socialNames[s.platform]}
                          className="border-cream/40 text-cream hover:bg-cream/10 grid size-10 place-items-center rounded-full border transition-colors"
                        >
                          <BrandIcon name={s.platform} className="size-5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {settings.whatsappUrl && (
                <>
                  <h2 className={heading}>{labels.chat}</h2>
                  <a
                    href={settings.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={labels.whatsapp}
                    className="bg-whatsapp text-navy-dark font-body inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[15px] leading-5 font-semibold"
                  >
                    <BrandIcon name="whatsapp" className="size-5" />
                    WhatsApp
                  </a>
                </>
              )}
            </div>
          )}
        </div>

        {news && (
          <div className="border-cream/20 flex flex-col gap-4 border-t pt-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-md">
              {news.heading && <h2 className={heading}>{news.heading}</h2>}
              {news.body && <p className={cn(item, 'mt-3')}>{news.body}</p>}
            </div>
            <NewsletterForm
              className="w-full lg:max-w-md"
              placeholder={news.placeholder ?? ''}
              buttonLabel={news.buttonLabel ?? 'Sign up'}
              labels={labels.newsletter}
            />
          </div>
        )}

        <div className="border-cream/20 text-lavender font-body flex flex-col gap-2 border-t pt-6 text-[13px] leading-[17px] sm:flex-row sm:justify-between">
          <p>
            © {year} {footer.copyright ?? settings.siteName}
          </p>
          {footer.note && <p>{footer.note}</p>}
        </div>
      </div>
    </footer>
  );
}

Footer.displayName = 'Footer';
