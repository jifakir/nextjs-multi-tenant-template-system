// lib/analytics-helpers.ts - Helper functions for analytics events

/**
 * Analytics Event Helpers
 * 
 * These functions help track custom events in Google Analytics
 * with tenant context automatically included
 */

declare global {
  interface Window {
    gtag: (
      command: 'config' | 'event' | 'js' | 'set',
      targetId: string | Date,
      config?: Record<string, any>
    ) => void;
  }
}

/**
 * Track a custom event in Google Analytics
 * Automatically includes tenant context
 */
export function trackEvent(
  eventName: string,
  eventParams?: {
    [key: string]: any;
    tenant_id?: number;
    tenant_username?: string;
  }
) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, {
      ...eventParams,
      timestamp: new Date().toISOString(),
    });
  }
}

/**
 * Track e-commerce events (purchases, add to cart, etc.)
 */
export function trackEcommerceEvent(
  eventType: 'purchase' | 'add_to_cart' | 'remove_from_cart' | 'view_item',
  data: {
    transaction_id?: string;
    value?: number;
    currency?: string;
    items?: Array<{
      item_id: string;
      item_name: string;
      price: number;
      quantity: number;
    }>;
    tenant_id?: number;
    tenant_username?: string;
  }
) {
  trackEvent(eventType, data);
}

/**
 * Track page view manually (useful for SPA navigation)
 */
export function trackPageView(
  pagePath: string,
  pageTitle?: string,
  tenantId?: number,
  tenantUsername?: string
) {
  trackEvent('page_view', {
    page_path: pagePath,
    page_title: pageTitle || document.title,
    tenant_id: tenantId,
    tenant_username: tenantUsername,
  });
}

/**
 * Track user actions (button clicks, form submissions, etc.)
 */
export function trackUserAction(
  actionName: string,
  actionCategory: string = 'user_action',
  tenantId?: number,
  tenantUsername?: string
) {
  trackEvent(actionName, {
    event_category: actionCategory,
    tenant_id: tenantId,
    tenant_username: tenantUsername,
  });
}

/**
 * Track conversions (leads, signups, etc.)
 */
export function trackConversion(
  conversionType: string,
  value?: number,
  currency: string = 'USD',
  tenantId?: number,
  tenantUsername?: string
) {
  trackEvent('conversion', {
    conversion_type: conversionType,
    value,
    currency,
    tenant_id: tenantId,
    tenant_username: tenantUsername,
  });
}

