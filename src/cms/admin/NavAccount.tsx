'use client';

import { useAuth, useConfig } from '@payloadcms/ui';

type AdminUser = { name?: string | null; email?: string; roles?: string[] | null };

const initialsOf = (source: string) =>
  source
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

/**
 * Bottom of the sidebar — replaces Payload's bare logout icon (`admin.components.logout.Button`)
 * with an account row: initials, name + role, and a clear "Log out" button.
 */
export function NavAccount() {
  const { user } = useAuth<AdminUser>();
  const {
    config: {
      routes: { admin },
      admin: {
        routes: { logout },
      },
    },
  } = useConfig();

  const name = user?.name?.trim() || user?.email?.split('@')[0] || 'Account';
  const role = user?.roles?.includes('admin') ? 'Admin' : 'Editor';

  return (
    <div className="sp-account">
      <span className="sp-account__avatar" aria-hidden="true">
        {initialsOf(user?.name?.trim() || user?.email || '?')}
      </span>
      <span className="sp-account__text">
        <span className="sp-account__name" title={user?.email}>
          {name}
        </span>
        <span className="sp-account__role">{role}</span>
      </span>
      <a className="sp-account__logout" href={`${admin}${logout}`} title="Log out">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
        </svg>
        <span className="sp-account__logout-label">Log out</span>
      </a>
    </div>
  );
}
