// templates/home_seven/pages/CartPage.tsx - Cart page component

import React from 'react';
import { Tenant } from '@/lib/tenant';
import styles from '../HomeSevenTemplate.module.css';

interface CartPageProps {
  tenant: Tenant;
}

export default function CartPage({ tenant }: CartPageProps) {
  return (
    <section className={styles.pageContent}>
      <div className={styles.pageContainer}>
        <h1 className={styles.pageTitle}>Shopping Cart</h1>
        <div className={styles.cartContainer}>
          <p>Your cart is currently empty.</p>
          <div className={styles.cartActions}>
            <button className={styles.shopButton}>Continue Shopping</button>
          </div>
        </div>
      </div>
    </section>
  );
}

