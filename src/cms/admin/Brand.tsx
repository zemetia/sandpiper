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

/** Login + create-first-user screen. */
export function Logo() {
  return (
    <div className="sp-logo">
      <Wordmark className="sp-logo__mark" />
      <span className="sp-logo__sub">Content studio</span>
    </div>
  );
}

/** The "S" of the wordmark plus its splash — readable at 28px where the full wordmark isn't. */
const MONOGRAM = new Set([4, 5, 18, 19, 20]);

/** Top-bar home link + browser-tab icon: the Sandpiper "S" on the butter circle. */
export function Icon() {
  return (
    <svg width={28} height={28} viewBox="0 0 100 100" aria-hidden="true" className="sp-badge">
      <circle cx="50" cy="50" r="50" className="sp-badge__bg" />
      <g transform="translate(23.4 -12.4) scale(0.44)">
        {WORDMARK_PATHS.map(([x, y, d, role], i) =>
          MONOGRAM.has(i) ? (
            <path
              key={i}
              transform={`translate(${x} ${y})`}
              d={d}
              className={role === 'ink' ? 'sp-wordmark__ink' : 'sp-wordmark__counter'}
            />
          ) : null,
        )}
      </g>
    </svg>
  );
}
