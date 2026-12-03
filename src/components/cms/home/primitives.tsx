import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { LinkVO } from '@/types/value-objects';

import { LinkTo } from '../LinkTo';

/** v2 pill button — Outfit 600, lower-case label, trailing arrow. */
export const v2ButtonVariants = cva(
  'font-body inline-flex items-center gap-2.5 rounded-full font-semibold whitespace-nowrap transition-[background-color,transform] active:translate-y-px',
  {
    variants: {
      tone: {
        butter: 'bg-butter text-navy hover:bg-warning-hover',
        deep: 'bg-cobalt-deep text-butter hover:bg-navy',
      },
      size: {
        lg: 'px-8 py-[18px] text-[17px] leading-[23px]',
        md: 'px-7 py-4 text-base leading-[21px]',
        sm: 'gap-1.5 px-5 py-3 text-sm leading-[19px]',
      },
    },
    defaultVariants: { tone: 'butter', size: 'lg' },
  },
);

export function V2Button({
  link,
  className,
  icon,
  ...variants
}: VariantProps<typeof v2ButtonVariants> & {
  link: LinkVO;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <LinkTo link={link} className={cn(v2ButtonVariants(variants), className)}>
      {link.label}
      {icon ?? <ArrowRight aria-hidden="true" className="size-[18px]" strokeWidth={1.5} />}
    </LinkTo>
  );
}

/** Small all-caps label above a v2 heading (Outfit 600, wide tracking). */
export function V2Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'font-body text-[13px] leading-[17px] font-semibold tracking-[0.18em] uppercase',
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Splits a textarea into its lines, dropping blanks. */
export const lines = (text: string | null | undefined) =>
  (text ?? '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
