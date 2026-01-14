// components/analytics/AnalyticsProvider.tsx - Analytics wrapper component

'use client';

import { Tenant } from '@/lib/tenant';
import GoogleAnalytics from './GoogleAnalytics';

interface AnalyticsProviderProps {
  tenant: Tenant;
  children?: React.ReactNode;
}

/**
 * Analytics Provider Component
 * 
 * Centralized component for managing all analytics platforms
 * per tenant. Currently supports:
 * - Google Analytics 4 (GA4)
 * - Google Tag Manager (GTM) - can be added
 * - Facebook Pixel - can be added
 * - Custom analytics - can be added
 */
export default function AnalyticsProvider({ tenant, children }: AnalyticsProviderProps) {
  return (
    <>
      {/* Google Analytics 4 */}
      {tenant.googleAnalyticsId && (
        <GoogleAnalytics
          measurementId={tenant.googleAnalyticsId}
          tenantId={tenant.id}
          tenantUsername={tenant.username}
        />
      )}

      {/* Google Tag Manager - Uncomment when needed */}
      {/* {tenant.googleTagManagerId && (
        <GoogleTagManager containerId={tenant.googleTagManagerId} tenantId={tenant.id} />
      )} */}

      {/* Facebook Pixel - Uncomment when needed */}
      {/* {tenant.facebookPixelId && (
        <FacebookPixel pixelId={tenant.facebookPixelId} tenantId={tenant.id} />
      )} */}

      {children}
    </>
  );
}

