// app/[username]/page.tsx - Path-based tenant routing (App Router)

import { notFound } from 'next/navigation';
import { identifyTenant } from '@/lib/tenant';
import TemplateLoader from '@/lib/template-loader';
import { headers } from 'next/headers';

interface PageProps {
  params: Promise<{ username: string }>;
}

export default async function TenantHomePage({ params }: PageProps) {
  const { username } = await params;
  const headersList = await headers();
  const host = headersList.get('host') || '';
  const pathname = `/${username}`;

  // Identify tenant
  const tenant = identifyTenant(host, pathname);

  if (!tenant) {
    notFound();
  }

  // In real app, fetch tenant data from API/database
  // const tenantData = await fetchTenantData(tenant.id);

  return (
    <TemplateLoader 
      tenant={tenant} 
      pageProps={{
        currentPage: 'home',
        pagePath: '',
        pages: [],
      }}
    >
      {/* Additional page-specific content can go here */}
    </TemplateLoader>
  );
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps) {
  const { username } = await params;
  const headersList = await headers();
  const host = headersList.get('host') || '';
  const tenant = identifyTenant(host, `/${username}`);

  if (!tenant) {
    return {
      title: 'Tenant Not Found',
    };
  }

  return {
    title: `${tenant.username}'s Website`,
    description: `Welcome to ${tenant.username}'s website`,
  };
}

