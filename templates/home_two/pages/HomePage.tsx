// templates/home_two/pages/HomePage.tsx - Home page component

import React from 'react';
import { Tenant } from '@/lib/tenant';
import styles from '../HomeTwoTemplate.module.css';

interface HomePageProps {
  tenant: Tenant;
}

export default function HomePage({ tenant }: HomePageProps) {
  return (
    <>
      {/* Hero Section - Template Two Style */}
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
      
      {/* Services Section */}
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
    </>
  );
}

