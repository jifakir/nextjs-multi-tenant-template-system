// templates/home_one/HomeOneTemplate.tsx - Template One (App Router compatible)

'use client'; // Client component for interactivity

import React from 'react';
import { Tenant } from '@/lib/tenant';
import Header from './components/Header';
import Footer from './components/Footer';
import styles from './HomeOneTemplate.module.css';

interface HomeOneTemplateProps {
  tenant: Tenant;
  pageProps?: any;
  children?: React.ReactNode;
}

export default function HomeOneTemplate({ tenant, children, pageProps }: HomeOneTemplateProps) {
  return (
    <div className={styles.container}>
      <Header tenant={tenant} />
      
      <main className={styles.main}>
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
        
        {/* Dynamic content from pages */}
        {children}
      </main>
      
      <Footer tenant={tenant} />
    </div>
  );
}
