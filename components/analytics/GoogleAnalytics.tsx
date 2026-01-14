// components/analytics/GoogleAnalytics.tsx - Per-tenant Google Analytics

'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

interface GoogleAnalyticsProps {
  measurementId: string;
  tenantId: number;
  tenantUsername: string;
}

/**
 * Google Analytics Component for Multi-Tenant System
 * 
 * Each tenant has their own GA4 Measurement ID
 * Tracks page views and events per tenant
 * Ensures complete data isolation between tenants
 */
export default function GoogleAnalytics({ 
  measurementId, 
  tenantId,
  tenantUsername 
}: GoogleAnalyticsProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Initialize GA4
  useEffect(() => {
    if (typeof window !== 'undefined' && window.gtag) {
      // Configure GA4 with tenant-specific settings
      window.gtag('config', measurementId, {
        // Custom dimension for tenant ID (requires setup in GA4)
        custom_map: {
          tenant_id: 'tenant_id',
          tenant_username: 'tenant_username',
        },
        // Send tenant info with every event
        tenant_id: tenantId,
        tenant_username: tenantUsername,
        // Page title with tenant context
        page_title: `${tenantUsername} - ${document.title}`,
      });
    }
  }, [measurementId, tenantId, tenantUsername]);

  // Track page views on route change
  useEffect(() => {
    if (typeof window !== 'undefined' && window.gtag) {
      const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');
      
      window.gtag('event', 'page_view', {
        page_path: url,
        page_title: document.title,
        tenant_id: tenantId,
        tenant_username: tenantUsername,
      });
    }
  }, [pathname, searchParams, tenantId, tenantUsername]);

  if (!measurementId) {
    return null;
  }

  return (
    <>
      {/* Google Analytics Script */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${measurementId}', {
              page_path: window.location.pathname,
              tenant_id: ${tenantId},
              tenant_username: '${tenantUsername}',
            });
          `,
        }}
      />
    </>
  );
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    gtag: (
      command: 'config' | 'event' | 'js' | 'set',
      targetId: string | Date,
      config?: Record<string, any>
    ) => void;
    dataLayer: any[];
  }
}

