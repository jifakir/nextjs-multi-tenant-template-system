// templates/home_one/pages/CartPage.tsx - Cart page component

import React from 'react';
import { Tenant } from '@/lib/tenant';
import styles from '../HomeOneTemplate.module.css';

interface CartPageProps {
  tenant: Tenant;
}

export default function CartPage({ tenant }: CartPageProps) {
  return (
    <section className={styles.pageContent}>
      <div className={styles.pageContainer}>
        <h1>Shopping Cart</h1>
        <div className={styles.cartContainer}>
          <p>Your cart is currently empty.</p>
          <div className={styles.cartActions}>
            <button className={styles.ctaButton}>Continue Shopping</button>
          </div>
        </div>
      </div>
    </section>
  );
}


