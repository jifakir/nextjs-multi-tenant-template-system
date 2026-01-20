// app/[username]/[...pages]/page.tsx - Multi-page support for tenants (App Router)

import { notFound } from 'next/navigation';
import { identifyTenant } from '@/lib/tenant';
import TemplateLoader from '@/lib/template-loader';
import { headers } from 'next/headers';

interface PageProps {
  params: Promise<{ username: string; pages?: string[] }>;
}

export default async function TenantPage({ params }: PageProps) {
  const { username, pages = [] } = await params;
  const headersList = await headers();
  const host = headersList.get('host') || '';
  const pathname = `/${username}${pages.length > 0 ? '/' + pages.join('/') : ''}`;

  // Identify tenant
  const tenant = identifyTenant(host, pathname);

  if (!tenant) {
    notFound();
  }

  // Determine current page (default to 'home' or 'index')
  const currentPage = pages.length === 0 ? 'home' : pages[0];
  const pagePath = pages.join('/');

  // In real app, fetch tenant data from API/database
  // const tenantData = await fetchTenantData(tenant.id);

  return (
    <TemplateLoader 
      tenant={tenant} 
      pageProps={{
        currentPage,
        pagePath,
        pages,
      }}
    >
      {/* Page-specific content will be rendered by the template */}
    </TemplateLoader>
  );
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps) {
  const { username, pages = [] } = await params;
  const headersList = await headers();
  const host = headersList.get('host') || '';
  const tenant = identifyTenant(host, `/${username}${pages.length > 0 ? '/' + pages.join('/') : ''}`);

  if (!tenant) {
    return {
      title: 'Tenant Not Found',
    };
  }

  const currentPage = pages.length === 0 ? 'home' : pages[0];
  const pageTitle = currentPage.charAt(0).toUpperCase() + currentPage.slice(1);

  return {
    title: `${pageTitle} - ${tenant.username}'s Website`,
    description: `Welcome to ${tenant.username}'s ${pageTitle} page`,
  };
}


