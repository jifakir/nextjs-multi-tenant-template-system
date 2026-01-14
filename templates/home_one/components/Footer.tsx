// templates/home_one/components/Footer.tsx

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
        <p>&copy; 2024 {tenant.username}. All rights reserved.</p>
        <p>Template: Home One</p>
      </div>
    </footer>
  );
}

