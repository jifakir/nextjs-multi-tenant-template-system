// app/[username]/layout.tsx - Tenant-specific layout (App Router)

import { notFound } from 'next/navigation';
import { identifyTenant } from '@/lib/tenant';
import { headers } from 'next/headers';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  params: Promise<{ username: string }>;
}

export default async function TenantLayout({ children, params }: LayoutProps) {
  const { username } = await params;
  const headersList = await headers();
  const host = headersList.get('host') || '';
  const tenant = identifyTenant(host, `/${username}`);

  if (!tenant) {
    notFound();
  }

  // Set tenant context - in App Router, we can use React Context
  // or pass tenant as prop to children
  return (
    <div data-tenant-id={tenant.id} data-tenant-theme={tenant.theme}>
      {children}
    </div>
  );
}

