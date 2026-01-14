// templates/home_seven/components/Header.tsx - E-commerce Header

import React from 'react';
import { Tenant } from '@/lib/tenant';
import styles from './Header.module.css';

interface HeaderProps {
  tenant: Tenant;
}

export default function Header({ tenant }: HeaderProps) {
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
            <h1>{tenant.username}</h1>
          </div>
          <div className={styles.searchBar}>
            <input type="text" placeholder="Search products..." />
            <button>🔍</button>
          </div>
          <div className={styles.cart}>
            <span>🛒</span>
            <span className={styles.cartCount}>0</span>
          </div>
        </div>
      </div>
      <nav className={styles.nav}>
        <div className={styles.container}>
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#deals">Deals</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
    </header>
  );
}

