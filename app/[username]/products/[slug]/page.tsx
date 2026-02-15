// app/[username]/products/[slug]/page.tsx - Dynamic product page (App Router)

import { notFound } from 'next/navigation';
import { identifyTenant } from '@/lib/tenant';
import { getProductBySlugAndUsername } from '@/lib/product';
import TemplateLoader from '@/lib/template-loader';
import { headers } from 'next/headers';

interface PageProps {
  params: Promise<{ username: string; slug: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { username, slug } = await params;
  const headersList = await headers();
  const host = headersList.get('host') || '';
  const pathname = `/${username}/products/${slug}`;

  // Identify tenant
  const tenant = identifyTenant(host, pathname);

  if (!tenant) {
    notFound();
  }

  // Fetch product data
  const product = getProductBySlugAndUsername(username, slug);

  if (!product) {
    notFound();
  }

  // In real app, fetch product data from API/database
  // const product = await fetchProduct(tenant.id, slug);

  return (
    <TemplateLoader 
      tenant={tenant} 
      pageProps={{
        currentPage: 'product',
        pagePath: `products/${slug}`,
        pages: ['products', slug],
        product, // Pass product data to template
      }}
    >
      {/* Product-specific content will be rendered by the template */}
    </TemplateLoader>
  );
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps) {
  const { username, slug } = await params;
  const headersList = await headers();
  const host = headersList.get('host') || '';
  const tenant = identifyTenant(host, `/${username}/products/${slug}`);

  if (!tenant) {
    return {
      title: 'Product Not Found',
    };
  }

  const product = getProductBySlugAndUsername(username, slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.name} - ${tenant.username}'s Store`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.image ? [product.image] : [],
    },
  };
}

