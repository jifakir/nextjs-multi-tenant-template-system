// templates/home_one/pages/HomePage.tsx - Home page component

import React from 'react';
import { Tenant } from '@/lib/tenant';
import styles from '../HomeOneTemplate.module.css';

interface HomePageProps {
  tenant: Tenant;
}

export default function HomePage({ tenant }: HomePageProps) {
  return (
    <>
      {/* Hero Section - Template One Style */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Welcome to {tenant.username}'s Website</h1>
          <p className={styles.heroSubtitle}>Template One - Modern & Clean Design</p>
          <button className={styles.ctaButton}>Get Started</button>
        </div>
      </section>
      
      {/* Features Section */}
      <section className={styles.features}>
        <h2>Our Features</h2>
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <h3>Feature 1</h3>
            <p>Description of feature one</p>
          </div>
          <div className={styles.featureCard}>
            <h3>Feature 2</h3>
            <p>Description of feature two</p>
          </div>
          <div className={styles.featureCard}>
            <h3>Feature 3</h3>
            <p>Description of feature three</p>
          </div>
        </div>
      </section>
    </>
  );
}


