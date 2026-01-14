# Multi-Template System for Next.js 16 App Router

## ✅ App Router Support

This prototype is **fully compatible with Next.js 16 App Router**. Here are the key differences from Pages Router:

## Architecture Changes

### 1. **Directory Structure**
```
app/                          # App Router directory
  ├── layout.tsx              # Root layout (replaces _app.tsx)
  ├── [username]/             # Dynamic route
  │   ├── layout.tsx         # Tenant-specific layout
  │   └── page.tsx           # Tenant home page (replaces index.tsx)
  └── api/
      └── tenants/
          └── [username]/
              └── route.ts   # API route
```

### 2. **Server Components by Default**
- Templates are marked with `'use client'` for interactivity
- Most components can be Server Components for better performance
- Data fetching happens in Server Components

### 3. **Async Components**
```typescript
// app/[username]/page.tsx
export default async function TenantHomePage({ params }: PageProps) {
  const { username } = await params; // params is now a Promise!
  // ... fetch data
}
```

### 4. **Metadata Generation**
```typescript
export async function generateMetadata({ params }: PageProps) {
  // Generate SEO metadata per tenant
}
```

## Key Features

### ✅ **Server-Side Rendering (SSR)**
- Templates render on the server
- Better SEO and initial load performance
- Data fetching in Server Components

### ✅ **Streaming & Suspense**
- Can use React Suspense for loading states
- Streaming support for better UX

### ✅ **Parallel Routes**
- Can create parallel routes for different template sections
- Example: `app/[username]/@hero/page.tsx`

### ✅ **Intercepting Routes**
- Can intercept routes for modals, etc.
- Example: `app/[username]/@modal/(.)products/[id]/page.tsx`

## How It Works

### 1. **Request Flow**
```
Request → Middleware → Layout → Page → Template
```

### 2. **Tenant Identification**
- Middleware identifies tenant from URL
- Adds tenant info to headers
- Layout/Page components read tenant data

### 3. **Template Loading**
- `TemplateLoader` is a Client Component (for interactivity)
- Dynamically loads template based on tenant.theme
- Templates can be Server or Client Components

## Subdomain Resolution Explained

### How Subdomain Routing Works

The system supports **two routing methods** for multi-tenancy:

1. **Subdomain-based**: `ecommerce.localhost:3000`
2. **Path-based**: `localhost:3000/ecommerce`

### Subdomain Detection Process

#### Step 1: Request Arrives
```
User visits: http://ecommerce.localhost:3000/
```

#### Step 2: Middleware Intercepts (middleware.ts)
```typescript
// Middleware extracts host from request
const host = request.headers.get('host'); // "ecommerce.localhost:3000"
const hostWithoutPort = host.split(':')[0]; // "ecommerce.localhost"

// Detects subdomain pattern
const hostParts = hostWithoutPort.split('.'); // ["ecommerce", "localhost"]
const isSubdomain = hostParts.length > 1 && 
                   hostParts[0] !== 'www' && 
                   hostParts[0] !== baseHost;
// isSubdomain = true (because "ecommerce" !== "localhost")
```

#### Step 3: Extract Username
```typescript
if (isSubdomain) {
  const username = hostParts[0]; // "ecommerce"
  // Identify tenant from username
  const tenant = identifyTenant(host, pathname);
}
```

#### Step 4: Tenant Identification (lib/tenant.ts)
```typescript
// Checks if tenant exists in database/mock data
const tenant = tenants[username]; // { id: 4, username: 'ecommerce', theme: 'home_seven' }

// Validates tenant is active
if (tenant.status === 1 && tenant.onlineStatus === 1) {
  return tenant; // ✅ Valid tenant
}
```

#### Step 5: URL Rewriting (Critical for App Router)
```typescript
// App Router requires path-based routes, so we rewrite subdomain to path
const url = request.nextUrl.clone();
url.pathname = `/${username}${pathname}`;
// Rewrites: "/" → "/ecommerce"
// This allows App Router to handle it as: app/[username]/page.tsx

return NextResponse.rewrite(url, {
  request: {
    headers: requestHeaders, // Adds tenant info to headers
  },
});
```

#### Step 6: App Router Handles Route
```
Request is rewritten to: /ecommerce
App Router matches: app/[username]/page.tsx
params.username = "ecommerce"
```

#### Step 7: Page Component Executes
```typescript
// app/[username]/page.tsx
export default async function TenantHomePage({ params }: PageProps) {
  const { username } = await params; // "ecommerce"
  const tenant = identifyTenant(host, `/${username}`);
  // tenant.theme = "home_seven"
  
  return <TemplateLoader tenant={tenant} />;
}
```

#### Step 8: Template Loads
```typescript
// lib/template-loader.tsx
const TemplateComponent = templateRegistry[tenant.theme];
// templateRegistry['home_seven'] = HomeSevenTemplate

return <HomeSevenTemplate tenant={tenant} />;
```

### Complete Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│ 1. User Request: ecommerce.localhost:3000              │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ 2. Middleware (middleware.ts)                          │
│    - Extracts: host = "ecommerce.localhost:3000"       │
│    - Detects: isSubdomain = true                       │
│    - Extracts: username = "ecommerce"                  │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ 3. Tenant Identification (lib/tenant.ts)               │
│    - Looks up: tenants['ecommerce']                     │
│    - Validates: status & onlineStatus                  │
│    - Returns: { id: 4, theme: 'home_seven' }          │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ 4. URL Rewriting                                        │
│    - Original: ecommerce.localhost:3000/               │
│    - Rewritten: localhost:3000/ecommerce               │
│    - Headers: x-tenant-id, x-tenant-theme added        │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ 5. App Router Route Matching                           │
│    - Matches: app/[username]/page.tsx                   │
│    - params.username = "ecommerce"                      │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ 6. Page Component (app/[username]/page.tsx)            │
│    - Fetches tenant data                                │
│    - Renders: <TemplateLoader tenant={tenant} />       │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ 7. Template Loader (lib/template-loader.tsx)           │
│    - Looks up: templateRegistry['home_seven']           │
│    - Returns: <HomeSevenTemplate />                      │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ 8. Template Renders                                    │
│    - HomeSevenTemplate displays e-commerce layout      │
│    - Tenant-specific content loaded                     │
└─────────────────────────────────────────────────────────┘
```

### Key Technical Details

#### Why URL Rewriting?

**App Router Limitation**: Next.js App Router doesn't natively support subdomain-based routing. It only understands path-based routes like `/username`.

**Solution**: Middleware rewrites the subdomain URL to a path-based URL internally, so:
- **User sees**: `ecommerce.localhost:3000` (clean subdomain)
- **App Router sees**: `/ecommerce` (path it understands)
- **Result**: Works seamlessly!

#### Header-Based Tenant Context

Middleware adds tenant information to request headers:
```typescript
requestHeaders.set('x-tenant-id', tenant.id.toString());
requestHeaders.set('x-tenant-username', tenant.username);
requestHeaders.set('x-tenant-theme', tenant.theme);
requestHeaders.set('x-is-subdomain', 'true');
```

These headers are available in Server Components:
```typescript
// In any Server Component
import { headers } from 'next/headers';

const headersList = await headers();
const tenantId = headersList.get('x-tenant-id');
const tenantTheme = headersList.get('x-tenant-theme');
```

#### Path-Based vs Subdomain Routing

| Feature | Subdomain | Path-Based |
|---------|-----------|------------|
| **URL** | `ecommerce.localhost:3000` | `localhost:3000/ecommerce` |
| **Detection** | Middleware extracts from host | Middleware extracts from path |
| **Rewriting** | ✅ Rewrites to `/ecommerce` | ❌ No rewriting needed |
| **SEO** | Better (cleaner URLs) | Good |
| **User Experience** | More professional | Simpler setup |

### Local Development Setup

For subdomain routing to work locally, you need to configure `/etc/hosts`:

```bash
# /etc/hosts
127.0.0.1 ecommerce.localhost
127.0.0.1 business.localhost
127.0.0.1 portfolio.localhost
```

This tells your OS to resolve these subdomains to `127.0.0.1` (localhost).

### Production Setup

In production:

1. **DNS Configuration**: Add wildcard DNS record
   ```
   *.yourdomain.com → Your Server IP
   ```

2. **Environment Variable**:
   ```env
   NEXT_PUBLIC_WEBSITE_HOST=yourdomain.com
   ```

3. **SSL Certificate**: Use wildcard SSL certificate
   ```
   *.yourdomain.com (covers all subdomains)
   ```

### Code Example: Complete Flow

```typescript
// 1. Middleware detects subdomain
export function middleware(request: NextRequest) {
  const host = request.headers.get('host'); // "ecommerce.localhost:3000"
  const hostParts = host.split('.');
  const username = hostParts[0]; // "ecommerce"
  
  // 2. Identify tenant
  const tenant = identifyTenant(host, pathname);
  
  // 3. Rewrite URL for App Router
  const url = request.nextUrl.clone();
  url.pathname = `/${username}`;
  
  // 4. Add tenant context to headers
  const headers = new Headers(request.headers);
  headers.set('x-tenant-theme', tenant.theme);
  
  // 5. Rewrite and continue
  return NextResponse.rewrite(url, { request: { headers } });
}

// 6. App Router handles rewritten URL
// app/[username]/page.tsx
export default async function Page({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params; // "ecommerce"
  const tenant = identifyTenant(host, `/${username}`);
  return <TemplateLoader tenant={tenant} />;
}
```

This architecture allows seamless subdomain routing while working within App Router's path-based routing system.

## Server vs Client Components

### Server Components (Default)
- No `'use client'` directive
- Can directly access database/API
- Better for static content
- No hooks, no event handlers

### Client Components
- Marked with `'use client'`
- Can use hooks, state, event handlers
- Better for interactive features

## Example: Mixed Server/Client

```typescript
// Server Component (default)
export default async function Page() {
  const data = await fetchData(); // Direct fetch
  return <Template data={data} />;
}

// Client Component
'use client';
export function Template({ data }) {
  const [state, setState] = useState();
  return <div onClick={handleClick}>...</div>;
}
```

## Benefits of App Router

1. **Better Performance**: Server Components reduce client bundle
2. **Improved SEO**: Better server-side rendering
3. **Streaming**: Progressive page loading
4. **Data Fetching**: Simpler data fetching patterns
5. **Layouts**: Nested layouts for better code organization
6. **Loading States**: Built-in loading.tsx support
7. **Error Handling**: Built-in error.tsx support

## Migration from Pages Router

If you have existing Pages Router code:

1. **Move `pages/` to `app/`**
2. **Rename `_app.tsx` to `layout.tsx`**
3. **Rename `index.tsx` to `page.tsx`**
4. **Add `'use client'` to components using hooks**
5. **Update API routes to `app/api/.../route.ts`**

## Testing

```bash
# Development
npm run dev

# Test tenants
http://localhost:3000/john    # Template One
http://localhost:3000/jane    # Template Two
http://localhost:3000/bob     # Template Seven
```

## Next Steps

1. **Add Loading States**: Create `app/[username]/loading.tsx`
2. **Add Error Handling**: Create `app/[username]/error.tsx`
3. **Add Not Found**: Create `app/[username]/not-found.tsx`
4. **Add Metadata**: Enhance SEO per tenant
5. **Add Streaming**: Use Suspense for better UX
