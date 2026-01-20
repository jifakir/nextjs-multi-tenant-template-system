// templates/home_seven/pages/AboutPage.tsx - About page component

import React from 'react';
import { Tenant } from '@/lib/tenant';
import styles from '../HomeSevenTemplate.module.css';

interface AboutPageProps {
  tenant: Tenant;
}

export default function AboutPage({ tenant }: AboutPageProps) {
  return (
    <section className={styles.pageContent}>
      <div className={styles.pageContainer}>
        <h1 className={styles.pageTitle}>About {tenant.username}</h1>
        <p className={styles.pageText}>
          Welcome to our about page. Here you can learn more about {tenant.username} and our mission.
        </p>
        <div className={styles.contentSection}>
          <h2>Our Story</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
            incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
        <div className={styles.contentSection}>
          <h2>Our Mission</h2>
          <p>
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut 
            aliquip ex ea commodo consequat.
          </p>
        </div>
      </div>
    </section>
  );
}

