// templates/home_seven/pages/HomePage.tsx - Home page component

'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Tenant } from '@/lib/tenant';
import { getProductsByTenantUsername } from '@/lib/product';
import styles from '../HomeSevenTemplate.module.css';

interface HomePageProps {
  tenant: Tenant;
}

// Helper function to generate tenant URL (similar to Header)
function getTenantUrl(tenant: Tenant, pathname: string | null, page: string = ''): string {
  const safePath = pathname || '/';
  const isPathBased =
    safePath === `/${tenant.username}` || safePath.startsWith(`/${tenant.username}/`);

  if (isPathBased) {
    return page ? `/${tenant.username}/${page}` : `/${tenant.username}`;
  }

  return page ? `/${page}` : '/';
}

export default function HomePage({ tenant }: HomePageProps) {
  const pathname = usePathname();
  const products = getProductsByTenantUsername(tenant.username);
  const featuredProducts = products.slice(0, 4); // Show first 4 products

  // Debug: Log products to console
  if (typeof window !== 'undefined') {
    console.log('Tenant:', tenant.username, 'Products:', products);
  }

  return (
    <>
      {/* Banner Section - E-commerce Style */}
      <section className={styles.banner}>
        <div className={styles.bannerContent}>
          <h1 className={styles.bannerTitle}>Welcome to {tenant.username}'s Store</h1>
          <p className={styles.bannerSubtitle}>Template Seven - E-commerce Design</p>
          <Link href={getTenantUrl(tenant, pathname, 'products')} className={styles.shopButton}>
            Shop Now
          </Link>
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
          {featuredProducts.length > 0 ? (
            featuredProducts.map((product) => {
              const productUrl = getTenantUrl(tenant, pathname, `products/${product.slug}`);
              // Debug: Log product URL
              if (typeof window !== 'undefined') {
                console.log('Product URL:', productUrl, 'for product:', product.name);
              }
              return (
                <Link 
                  key={product.id} 
                  href={productUrl} 
                  className={styles.productCardLink}
                  onClick={(e) => {
                    // Ensure link works
                    console.log('Navigating to:', productUrl);
                  }}
                >
                  <div className={styles.productCard}>
                    <div className={styles.productImage}>
                      {product.image ? (
                        <img src={product.image} alt={product.name} />
                      ) : (
                        <span>{product.name.charAt(0)}</span>
                      )}
                    </div>
                    <div className={styles.productCardContent}>
                      <h3>{product.name}</h3>
                      <p className={styles.productPrice}>${product.price.toFixed(2)}</p>
                      <div className={styles.productCardButton}>View Details</div>
                    </div>
                  </div>
                </Link>
              );
            })
          ) : (
            // Fallback if no products
            [1, 2, 3, 4].map((i) => (
              <div key={i} className={styles.productCard}>
                <div className={styles.productImage}>Product {i}</div>
                <h3>Product Name {i}</h3>
                <p className={styles.productPrice}>$99.99</p>
                <button className={styles.addToCart}>Add to Cart</button>
              </div>
            ))
          )}
        </div>
        {products.length > featuredProducts.length && (
          <div className={styles.viewAllProducts}>
            <Link href={getTenantUrl(tenant, pathname, 'products')} className={styles.viewAllButton}>
              View All Products ({products.length})
            </Link>
          </div>
        )}
      </section>
    </>
  );
}

