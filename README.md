# Multi-Template System Prototype for Next.js 16 App Router

This prototype demonstrates how to implement a multi-template system in Next.js 16 using the **App Router**, similar to Laravel's theme system.

## ✅ App Router Compatible

This prototype is fully compatible with Next.js 16 App Router:
- Uses `app/` directory structure
- Server Components by default
- Client Components where needed (`'use client'`)
- Async components and data fetching
- Built-in loading, error, and not-found states

## Architecture Overview

- Templates stored in `/templates/[theme-name]/`
- Each template has its own layout, components, and styles
- Tenant settings determine which template to use
- Dynamic template loading based on tenant configuration
- Server-side rendering for better SEO and performance

## Quick Start

```bash
npm install
npm run dev
```

### Subdomain Routing (Recommended)

First, add to `/etc/hosts`:
```
127.0.0.1 ecommerce.localhost
127.0.0.1 business.localhost
127.0.0.1 portfolio.localhost
```

Then visit:
- `http://ecommerce.localhost:3000` → Template Seven (E-commerce)
- `http://business.localhost:3000` → Template Two (Business)
- `http://portfolio.localhost:3000` → Template One (Portfolio)

### Path-Based Routing

- `http://localhost:3000/john` → Template One
- `http://localhost:3000/jane` → Template Two
- `http://localhost:3000/bob` → Template Seven

See [SETUP.md](./SETUP.md) for detailed subdomain setup instructions.

## Troubleshooting

If you see a middleware deprecation warning, it's a false positive. See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for details.

