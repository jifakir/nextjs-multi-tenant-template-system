// templates/home_seven/components/Footer.tsx

import React from 'react';
import { Tenant } from '@/lib/tenant';
import styles from './Footer.module.css';

interface FooterProps {
  tenant: Tenant;
}

export default function Footer({ tenant }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerGrid}>
          <div className={styles.footerColumn}>
            <h3>{tenant.username}</h3>
            <p>Your trusted online store</p>
          </div>
          <div className={styles.footerColumn}>
            <h4>Quick Links</h4>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
            <a href="#faq">FAQ</a>
          </div>
          <div className={styles.footerColumn}>
            <h4>Customer Service</h4>
            <a href="#shipping">Shipping</a>
            <a href="#returns">Returns</a>
            <a href="#support">Support</a>
          </div>
          <div className={styles.footerColumn}>
            <h4>Template</h4>
            <p>Home Seven - E-commerce</p>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>&copy; 2024 {tenant.username}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

