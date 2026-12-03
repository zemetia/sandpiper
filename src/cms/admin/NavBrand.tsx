import { Link } from '@payloadcms/ui';

import { Wordmark } from './Brand';

/** Sidebar header — the Sandpiper wordmark, doubling as the dashboard link. */
export function NavBrand() {
  return (
    <Link
      className="sp-nav-brand"
      href="/admin"
      prefetch={false}
      aria-label="Sandpiper — dashboard"
    >
      <Wordmark className="sp-nav-brand__mark" />
      <span className="sp-nav-brand__sub">Content studio</span>
    </Link>
  );
}
