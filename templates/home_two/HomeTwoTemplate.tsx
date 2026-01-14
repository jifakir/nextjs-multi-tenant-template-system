// templates/home_two/HomeTwoTemplate.tsx - Template Two (App Router compatible)

'use client'; // Client component for interactivity

import React from 'react';
import { Tenant } from '@/lib/tenant';
import Header from './components/Header';
import Footer from './components/Footer';
import styles from './HomeTwoTemplate.module.css';

interface HomeTwoTemplateProps {
  tenant: Tenant;
  pageProps?: any;
  children?: React.ReactNode;
}

export default function HomeTwoTemplate({ tenant, children, pageProps }: HomeTwoTemplateProps) {
  return (
    <div className={styles.container}>
      <Header tenant={tenant} />
      
      <main className={styles.main}>
        {/* Hero Section - Template Two Style (Different Layout) */}
        <section className={styles.hero}>
          <div className={styles.heroLeft}>
            <h1 className={styles.heroTitle}>Welcome to {tenant.username}'s Website</h1>
            <p className={styles.heroSubtitle}>Template Two - Professional Business Design</p>
            <div className={styles.buttonGroup}>
              <button className={styles.primaryButton}>Learn More</button>
              <button className={styles.secondaryButton}>Contact Us</button>
            </div>
          </div>
          <div className={styles.heroRight}>
            <div className={styles.heroImage}>Image Placeholder</div>
          </div>
        </section>
        
        {/* Services Section - Different from Template One */}
        <section className={styles.services}>
          <h2 className={styles.sectionTitle}>Our Services</h2>
          <div className={styles.serviceList}>
            <div className={styles.serviceItem}>
              <div className={styles.serviceIcon}>📊</div>
              <h3>Service 1</h3>
              <p>Professional service description</p>
            </div>
            <div className={styles.serviceItem}>
              <div className={styles.serviceIcon}>💼</div>
              <h3>Service 2</h3>
              <p>Professional service description</p>
            </div>
            <div className={styles.serviceItem}>
              <div className={styles.serviceIcon}>🎯</div>
              <h3>Service 3</h3>
              <p>Professional service description</p>
            </div>
          </div>
        </section>
        
        {/* Dynamic content */}
        {children}
      </main>
      
      <Footer tenant={tenant} />
    </div>
  );
}
