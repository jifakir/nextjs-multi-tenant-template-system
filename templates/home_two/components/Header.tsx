// templates/home_two/components/Header.tsx

'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Tenant } from '@/lib/tenant';
import styles from './Header.module.css';

interface HeaderProps {
  tenant: Tenant;
  currentPage?: string;
}

// Helper function to generate tenant URL
// Uses the current pathname to infer whether we're on a subdomain
// (e.g. portfolio.localhost:3000/about) or path-based route
// (e.g. localhost:3000/portfolio/about).
function getTenantUrl(tenant: Tenant, pathname: string | null, page: string = ''): string {
  const safePath = pathname || '/';

  // Path-based: URL starts with /username or /username/...
  const isPathBased =
    safePath === `/${tenant.username}` || safePath.startsWith(`/${tenant.username}/`);

  if (isPathBased) {
    // localhost:3000/username[/page]
    return page ? `/${tenant.username}/${page}` : `/${tenant.username}`;
  }

  // Subdomain-based: username.localhost:3000[/page]
  return page ? `/${page}` : '/';
}

export default function Header({ tenant, currentPage }: HeaderProps) {
  const pathname = usePathname();
  
  const navItems = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Cart', page: 'cart' },
    { label: 'Settings', page: 'settings' },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href={getTenantUrl(tenant, pathname)}>
            <h1>{tenant.username.toUpperCase()}</h1>
          </Link>
        </div>
        <nav className={styles.nav}>
          {navItems.map((item) => {
            const href = getTenantUrl(tenant, pathname, item.page === 'home' ? '' : item.page);
            const isActive = currentPage === item.page || (item.page === 'home' && !currentPage);
            
            return (
              <Link
                key={item.page}
                href={href}
                className={isActive ? styles.active : ''}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

