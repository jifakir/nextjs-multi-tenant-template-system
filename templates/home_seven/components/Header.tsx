// templates/home_seven/components/Header.tsx - E-commerce Header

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
    { label: 'Products', page: 'products' },
    { label: 'About', page: 'about' },
    { label: 'Cart', page: 'cart' },
    { label: 'Settings', page: 'settings' },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <div className={styles.container}>
          <p>Free Shipping on Orders Over $50</p>
          <div className={styles.topLinks}>
            <a href="#account">Account</a>
            <a href="#wishlist">Wishlist</a>
          </div>
        </div>
      </div>
      <div className={styles.mainHeader}>
        <div className={styles.container}>
          <div className={styles.logo}>
            <Link href={getTenantUrl(tenant, pathname)}>
              <h1>{tenant.username}</h1>
            </Link>
          </div>
          <div className={styles.searchBar}>
            <input type="text" placeholder="Search products..." />
            <button>🔍</button>
          </div>
          <div className={styles.cart}>
            <Link href={getTenantUrl(tenant, pathname, 'cart')}>
              <span>🛒</span>
              <span className={styles.cartCount}>0</span>
            </Link>
          </div>
        </div>
      </div>
      <nav className={styles.nav}>
        <div className={styles.container}>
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
        </div>
      </nav>
    </header>
  );
}

