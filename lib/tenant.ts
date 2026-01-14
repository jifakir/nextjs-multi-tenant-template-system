// lib/tenant.ts - Tenant identification and template resolution

export interface Tenant {
  id: number;
  username: string;
  theme: string; // Template name (e.g., 'home_one', 'home_two', 'home_seven')
  status: number;
  onlineStatus: number;
  // Analytics configuration
  googleAnalyticsId?: string; // GA4 Measurement ID (e.g., 'G-XXXXXXXXXX')
  googleTagManagerId?: string; // GTM Container ID (e.g., 'GTM-XXXXXXX')
  facebookPixelId?: string; // Facebook Pixel ID
  customAnalytics?: Record<string, any>; // For other analytics platforms
}

// Mock tenant data - In real app, fetch from API/database
const tenants: Record<string, Tenant> = {
  'john': {
    id: 1,
    username: 'john',
    theme: 'home_one',
    status: 1,
    onlineStatus: 1,
    googleAnalyticsId: 'G-XXXXXXXXXX', // Replace with actual GA4 ID
  },
  'jane': {
    id: 2,
    username: 'jane',
    theme: 'home_two',
    status: 1,
    onlineStatus: 1,
    googleAnalyticsId: 'G-YYYYYYYYYY', // Replace with actual GA4 ID
  },
  'bob': {
    id: 3,
    username: 'bob',
    theme: 'home_seven',
    status: 1,
    onlineStatus: 1,
    googleAnalyticsId: 'G-ZZZZZZZZZZ', // Replace with actual GA4 ID
  },
  'ecommerce': {
    id: 4,
    username: 'ecommerce',
    theme: 'home_seven',
    status: 1,
    onlineStatus: 1,
    googleAnalyticsId: 'G-ECOMMERCE1', // E-commerce tenant GA ID
  },
  'business': {
    id: 5,
    username: 'business',
    theme: 'home_two',
    status: 1,
    onlineStatus: 1,
    googleAnalyticsId: 'G-BUSINESS01', // Business tenant GA ID
  },
  'portfolio': {
    id: 6,
    username: 'portfolio',
    theme: 'home_one',
    status: 1,
    onlineStatus: 1,
    googleAnalyticsId: 'G-PORTFOLIO1', // Portfolio tenant GA ID
  },
};

/**
 * Identify tenant from host and path
 * Similar to Laravel's getUser() helper
 * Supports both subdomain and path-based routing
 */
export function identifyTenant(host: string, pathname: string): Tenant | null {
  const websiteHost = process.env.NEXT_PUBLIC_WEBSITE_HOST || 'localhost:3000';
  
  // Remove port for comparison
  const hostWithoutPort = host.split(':')[0];
  const baseHost = websiteHost.split(':')[0];
  
  let username: string | null = null;
  
  // Check if it's subdomain (username.localhost or username.domain.com)
  const hostParts = hostWithoutPort.split('.');
  const isSubdomain = hostParts.length > 1 && 
                      hostParts[0] !== 'www' && 
                      hostParts[0] !== baseHost &&
                      (hostParts.includes(baseHost) || hostParts.includes('localhost'));
  
  if (isSubdomain) {
    // Subdomain-based: username.localhost or username.domain.com
    username = hostParts[0];
  }
  // Check if it's path-based URL (domain.com/username)
  else if (hostWithoutPort === baseHost || hostWithoutPort === `www.${baseHost}`) {
    const pathParts = pathname.split('/').filter(Boolean);
    username = pathParts[0] || null;
  }
  // Custom domain - would need database lookup in real app
  // For now, return null for custom domains
  
  if (!username || !tenants[username]) {
    return null;
  }
  
  const tenant = tenants[username];
  
  // Check if tenant is active
  if (tenant.status !== 1 || tenant.onlineStatus !== 1) {
    return null;
  }
  
  return tenant;
}

/**
 * Get template name for tenant
 */
export function getTenantTemplate(tenant: Tenant): string {
  return tenant.theme || 'home_one'; // Default template
}
