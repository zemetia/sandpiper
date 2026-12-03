import { WORDMARK_PATHS } from '../../components/shared/Logo/paths';

/**
 * The Sandpiper Cafe logo for the admin. Same vector paths as the site `<Logo>`, but coloured
 * through `.sp-wordmark` classes in `custom.css` (the admin doesn't load the site's Tailwind).
 */
function Paths() {
  return WORDMARK_PATHS.map(([x, y, d, role], i) => (
    <path
      key={i}
      transform={`translate(${x} ${y})`}
      d={d}
      className={role === 'ink' ? 'sp-wordmark__ink' : 'sp-wordmark__counter'}
    />
  ));
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 516 220" aria-hidden="true" className={`sp-wordmark ${className ?? ''}`}>
      <Paths />
    </svg>
  );
}

/** Round badge — the wordmark on the butter circle (same as the favicon). */
export function Badge({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 540 540" aria-hidden="true" className="sp-badge">
      <circle cx="270" cy="270" r="270" className="sp-badge__bg" />
      <g transform="translate(17.404 170.56)">
        <Paths />
      </g>
    </svg>
  );
}

/** Login + create-first-user screen. */
export function Logo() {
  return (
    <div className="sp-logo">
      <Wordmark className="sp-logo__mark" />
      <span className="sp-logo__sub">Content studio</span>
    </div>
  );
}

/** Browser-tab + collapsed-nav icon. */
export function Icon() {
  return <Badge size={28} />;
}
