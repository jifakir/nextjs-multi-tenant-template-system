// lib/product.ts - Product data structure and utilities

export interface Product {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  images?: string[];
  category?: string;
  inStock: boolean;
  stock?: number;
  tenantId: number; // Associate product with tenant
  // Additional product fields
  sku?: string;
  brand?: string;
  rating?: number;
  reviews?: number;
  specifications?: Record<string, string>;
}

// Mock product data - In real app, fetch from API/database
// Products are associated with tenants
const products: Record<string, Product[]> = {
  'ecommerce': [
    {
      id: 1,
      slug: 'wireless-headphones',
      name: 'Wireless Bluetooth Headphones',
      description: 'Experience crystal-clear audio with our premium wireless headphones. Features active noise cancellation, 30-hour battery life, and comfortable over-ear design.',
      price: 199.99,
      image: '/images/headphones.jpg',
      images: ['/images/headphones-1.jpg', '/images/headphones-2.jpg'],
      category: 'Electronics',
      inStock: true,
      stock: 50,
      tenantId: 4,
      sku: 'WH-001',
      brand: 'AudioPro',
      rating: 4.5,
      reviews: 128,
      specifications: {
        'Battery Life': '30 hours',
        'Connectivity': 'Bluetooth 5.0',
        'Noise Cancellation': 'Active',
        'Weight': '250g'
      }
    },
    {
      id: 2,
      slug: 'smart-watch',
      name: 'Smart Watch Pro',
      description: 'Advanced smartwatch with health tracking and notifications.',
      price: 299.99,
      image: '/images/smartwatch.jpg',
      category: 'Electronics',
      inStock: true,
      stock: 30,
      tenantId: 4,
      sku: 'SW-002',
      brand: 'TechWear',
      rating: 4.8,
      reviews: 256,
    },
    {
      id: 3,
      slug: 'cotton-t-shirt',
      name: 'Premium Cotton T-Shirt',
      description: 'Comfortable 100% cotton t-shirt in various colors.',
      price: 29.99,
      image: '/images/tshirt.jpg',
      category: 'Fashion',
      inStock: true,
      stock: 100,
      tenantId: 4,
      sku: 'TS-003',
      brand: 'FashionCo',
      rating: 4.2,
      reviews: 89,
    },
  ],
  'bob': [
    {
      id: 4,
      slug: 'gaming-keyboard',
      name: 'Mechanical Gaming Keyboard',
      description: 'RGB mechanical keyboard with customizable keys.',
      price: 149.99,
      image: '/images/keyboard.jpg',
      category: 'Gaming',
      inStock: true,
      stock: 25,
      tenantId: 3,
      sku: 'KB-004',
      brand: 'GameTech',
      rating: 4.6,
      reviews: 192,
    },
  ],
};

/**
 * Get product by slug for a specific tenant
 */
export function getProductBySlug(tenantId: number, slug: string): Product | null {
  // Find tenant username from tenantId (in real app, use proper lookup)
  const tenantUsernames: Record<number, string> = {
    1: 'john',
    2: 'jane',
    3: 'bob',
    4: 'ecommerce',
    5: 'business',
    6: 'portfolio',
  };
  const tenantUsername = tenantUsernames[tenantId];
  
  if (!tenantUsername || !products[tenantUsername]) {
    return null;
  }
  
  return products[tenantUsername].find(p => p.slug === slug) || null;
}

/**
 * Get all products for a tenant by ID
 */
export function getProductsByTenant(tenantId: number): Product[] {
  const tenantUsernames: Record<number, string> = {
    1: 'john',
    2: 'jane',
    3: 'bob',
    4: 'ecommerce',
    5: 'business',
    6: 'portfolio',
  };
  const tenantUsername = tenantUsernames[tenantId];
  
  if (!tenantUsername || !products[tenantUsername]) {
    return [];
  }
  
  return products[tenantUsername];
}

/**
 * Get all products for a tenant by username
 */
export function getProductsByTenantUsername(username: string): Product[] {
  if (!products[username]) {
    return [];
  }
  
  return products[username];
}

/**
 * Get product by slug using tenant username
 */
export function getProductBySlugAndUsername(username: string, slug: string): Product | null {
  if (!products[username]) {
    return null;
  }
  
  return products[username].find(p => p.slug === slug) || null;
}

