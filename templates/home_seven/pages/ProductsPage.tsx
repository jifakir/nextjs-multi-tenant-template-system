// templates/home_seven/pages/ProductsPage.tsx - Products listing page component

'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Tenant } from '@/lib/tenant';
import { getProductsByTenantUsername } from '@/lib/product';
import styles from '../HomeSevenTemplate.module.css';

interface ProductsPageProps {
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

export default function ProductsPage({ tenant }: ProductsPageProps) {
  const pathname = usePathname();
  const products = getProductsByTenantUsername(tenant.username);

  // Debug: Log products to console
  if (typeof window !== 'undefined') {
    console.log('ProductsPage - Tenant:', tenant.username, 'Products:', products);
  }

  return (
    <div className={styles.productsPage}>
      <div className={styles.productsPageHeader}>
        <h1 className={styles.pageTitle}>All Products</h1>
        <p className={styles.pageSubtitle}>
          Browse our complete collection of {products.length} products
        </p>
      </div>

      {products.length > 0 ? (
        <div className={styles.productGrid}>
          {products.map((product) => {
            const productUrl = getTenantUrl(tenant, pathname, `products/${product.slug}`);
            return (
              <Link key={product.id} href={productUrl} className={styles.productCardLink}>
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
                    {product.brand && (
                      <p className={styles.productBrand}>{product.brand}</p>
                    )}
                    {product.rating && (
                      <div className={styles.productRating}>
                        <span>⭐ {product.rating}</span>
                        {product.reviews && (
                          <span className={styles.reviewCount}>({product.reviews})</span>
                        )}
                      </div>
                    )}
                    <p className={styles.productPrice}>${product.price.toFixed(2)}</p>
                    <div className={styles.productCardButton}>
                      View Details
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className={styles.noProducts}>
          <p>No products available at the moment.</p>
          <Link href={getTenantUrl(tenant, pathname)} className={styles.backButton}>
            ← Back to Home
          </Link>
        </div>
      )}
    </div>
  );
}

