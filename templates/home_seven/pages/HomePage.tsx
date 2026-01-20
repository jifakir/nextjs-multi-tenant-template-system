// templates/home_seven/pages/HomePage.tsx - Home page component

import React from 'react';
import { Tenant } from '@/lib/tenant';
import styles from '../HomeSevenTemplate.module.css';

interface HomePageProps {
  tenant: Tenant;
}

export default function HomePage({ tenant }: HomePageProps) {
  return (
    <>
      {/* Banner Section - E-commerce Style */}
      <section className={styles.banner}>
        <div className={styles.bannerContent}>
          <h1 className={styles.bannerTitle}>Welcome to {tenant.username}'s Store</h1>
          <p className={styles.bannerSubtitle}>Template Seven - E-commerce Design</p>
          <button className={styles.shopButton}>Shop Now</button>
        </div>
      </section>
      
      {/* Product Categories */}
      <section className={styles.categories}>
        <h2 className={styles.sectionTitle}>Shop by Category</h2>
        <div className={styles.categoryGrid}>
          <div className={styles.categoryCard}>
            <div className={styles.categoryImage}>📱</div>
            <h3>Electronics</h3>
          </div>
          <div className={styles.categoryCard}>
            <div className={styles.categoryImage}>👕</div>
            <h3>Fashion</h3>
          </div>
          <div className={styles.categoryCard}>
            <div className={styles.categoryImage}>🏠</div>
            <h3>Home & Living</h3>
          </div>
          <div className={styles.categoryCard}>
            <div className={styles.categoryImage}>🎮</div>
            <h3>Gaming</h3>
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className={styles.products}>
        <h2 className={styles.sectionTitle}>Featured Products</h2>
        <div className={styles.productGrid}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className={styles.productCard}>
              <div className={styles.productImage}>Product {i}</div>
              <h3>Product Name {i}</h3>
              <p className={styles.productPrice}>$99.99</p>
              <button className={styles.addToCart}>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

