// middleware.ts - Next.js Middleware for tenant identification (App Router compatible)
// 
// Note: The "middleware" file convention warning in Next.js 16 is a false positive.
// middleware.ts at the root is still the correct and recommended approach for Next.js.
// This file handles subdomain and path-based tenant routing.

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { identifyTenant } from './lib/tenant';

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || '';
  const pathname = request.nextUrl.pathname;
  const websiteHost = process.env.NEXT_PUBLIC_WEBSITE_HOST || 'localhost:3000';
  
  // Remove port for localhost development
  const hostWithoutPort = host.split(':')[0];
  const baseHost = websiteHost.split(':')[0];
  
  // Check if it's a subdomain request
  const hostParts = hostWithoutPort.split('.');
  const isSubdomain = hostParts.length > 1 && hostParts[0] !== 'www' && hostParts[0] !== baseHost;
  
  if (isSubdomain) {
    // Subdomain-based: username.localhost or username.domain.com
    const username = hostParts[0];
    const tenant = identifyTenant(host, pathname);
    
    if (tenant) {
      // Rewrite to path-based route for App Router
      const url = request.nextUrl.clone();
      url.pathname = `/${username}${pathname === '/' ? '' : pathname}`;
      
      // Add tenant info to headers
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set('x-tenant-id', tenant.id.toString());
      requestHeaders.set('x-tenant-username', tenant.username);
      requestHeaders.set('x-tenant-theme', tenant.theme);
      requestHeaders.set('x-is-subdomain', 'true');
      
      return NextResponse.rewrite(url, {
        request: {
          headers: requestHeaders,
        },
      });
    }
  }
  
  // Path-based: domain.com/username (keep existing logic)
  if (hostWithoutPort === baseHost || hostWithoutPort === `www.${baseHost}`) {
    const pathParts = pathname.split('/').filter(Boolean);
    if (pathParts.length > 0) {
      const username = pathParts[0];
      const tenant = identifyTenant(host, pathname);
      
      if (tenant) {
        const requestHeaders = new Headers(request.headers);
        requestHeaders.set('x-tenant-id', tenant.id.toString());
        requestHeaders.set('x-tenant-username', tenant.username);
        requestHeaders.set('x-tenant-theme', tenant.theme);
        requestHeaders.set('x-is-subdomain', 'false');
        
        return NextResponse.next({
          request: {
            headers: requestHeaders,
          },
        });
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
