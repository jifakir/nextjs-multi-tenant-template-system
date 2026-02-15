// templates/home_seven/pages/ProductPage.tsx - Product detail page component

'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Tenant } from '@/lib/tenant';
import { Product } from '@/lib/product';
import Link from 'next/link';
import styles from '../HomeSevenTemplate.module.css';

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

interface ProductPageProps {
  tenant: Tenant;
  product?: Product;
}

export default function ProductPage({ tenant, product }: ProductPageProps) {
  const pathname = usePathname();
  const homeUrl = getTenantUrl(tenant, pathname);

  // If no product is provided, show a placeholder
  if (!product) {
    return (
      <div className={styles.productDetail}>
        <div className={styles.productNotFound}>
          <h1>Product Not Found</h1>
          <p>The product you're looking for doesn't exist.</p>
          <Link href={homeUrl} className={styles.backButton}>
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.productDetail}>
      {/* Breadcrumb */}
      <nav className={styles.breadcrumb}>
        <Link href={homeUrl}>Home</Link>
        <span> / </span>
        <Link href={homeUrl}>Products</Link>
        <span> / </span>
        <span>{product.name}</span>
      </nav>

      <div className={styles.productDetailContainer}>
        {/* Product Images */}
        <div className={styles.productImages}>
          <div className={styles.mainImage}>
            {product.image ? (
              <img src={product.image} alt={product.name} />
            ) : (
              <div className={styles.placeholderImage}>
                {product.name.charAt(0)}
              </div>
            )}
          </div>
          {product.images && product.images.length > 0 && (
            <div className={styles.thumbnailImages}>
              {product.images.map((img, idx) => (
                <div key={idx} className={styles.thumbnail}>
                  <img src={img} alt={`${product.name} ${idx + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className={styles.productInfo}>
          <h1 className={styles.productTitle}>{product.name}</h1>
          
          {product.brand && (
            <p className={styles.productBrand}>Brand: {product.brand}</p>
          )}

          {product.rating && (
            <div className={styles.productRating}>
              <span>⭐ {product.rating}</span>
              {product.reviews && (
                <span className={styles.reviewCount}>({product.reviews} reviews)</span>
              )}
            </div>
          )}

          <div className={styles.productPrice}>
            <span className={styles.price}>${product.price.toFixed(2)}</span>
          </div>

          <div className={styles.productDescription}>
            <h2>Description</h2>
            <p>{product.description}</p>
          </div>

          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div className={styles.productSpecifications}>
              <h2>Specifications</h2>
              <table className={styles.specTable}>
                <tbody>
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <tr key={key}>
                      <td className={styles.specKey}>{key}</td>
                      <td className={styles.specValue}>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className={styles.productActions}>
            {product.inStock ? (
              <>
                <button className={styles.addToCartButton}>Add to Cart</button>
                <button className={styles.buyNowButton}>Buy Now</button>
                {product.stock && (
                  <p className={styles.stockInfo}>
                    {product.stock} items in stock
                  </p>
                )}
              </>
            ) : (
              <button className={styles.outOfStockButton} disabled>
                Out of Stock
              </button>
            )}
          </div>

          {product.sku && (
            <p className={styles.productSku}>SKU: {product.sku}</p>
          )}
        </div>
      </div>
    </div>
  );
}

