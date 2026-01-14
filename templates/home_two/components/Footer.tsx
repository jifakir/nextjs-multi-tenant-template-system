// templates/home_two/components/Footer.tsx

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
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3>{tenant.username}</h3>
            <p>Professional Business Solutions</p>
          </div>
          <div className={styles.footerSection}>
            <h4>Quick Links</h4>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>
          <div className={styles.footerSection}>
            <h4>Template</h4>
            <p>Home Two</p>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>&copy; 2024 {tenant.username}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

