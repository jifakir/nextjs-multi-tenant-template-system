# 🚀 Next.js Multi-Tenant Template System

A production-ready multi-tenant SaaS platform prototype built with **Next.js 16 App Router**, featuring dynamic template loading, subdomain routing, and complete tenant isolation.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

## ✨ Features

- 🎨 **Multi-Template System** - Dynamically load different themes/templates per tenant
- 🌐 **Subdomain Routing** - Support for `tenant.yourdomain.com` style URLs
- 🛣️ **Path-Based Routing** - Alternative `yourdomain.com/tenant` routing
- ⚡ **Next.js 16 App Router** - Built with latest App Router architecture
- 🔒 **Tenant Isolation** - Complete data isolation per tenant
- 🎯 **TypeScript** - Full type safety throughout
- 🚀 **Server Components** - Optimized performance with Server Components
- 📱 **Responsive Design** - Mobile-first responsive templates
- 🎭 **3 Ready Templates** - Portfolio, Business, and E-commerce templates included

## 🎯 Use Cases

- **SaaS Platforms** - Multi-tenant SaaS applications
- **White-Label Solutions** - Customizable platforms for clients
- **Template Marketplaces** - Platforms selling website templates
- **Agency Platforms** - Manage multiple client websites
- **Learning Resource** - Understand multi-tenancy patterns in Next.js

## 📋 Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm
- Basic knowledge of Next.js and React

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/nextjs-multi-tenant-template-system.git
cd nextjs-multi-tenant-template-system
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Configure Local Development

Add subdomain entries to your `/etc/hosts` file:

**macOS/Linux:**
```bash
sudo nano /etc/hosts
```

**Windows:**
- Open Notepad as Administrator
- Open: `C:\Windows\System32\drivers\etc\hosts`

Add these lines:
```
127.0.0.1 ecommerce.localhost
127.0.0.1 business.localhost
127.0.0.1 portfolio.localhost
```

### 4. Run Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

### 5. Test the Application

**Subdomain Routing:**
- 🌐 http://ecommerce.localhost:3000 → E-commerce template
- 🌐 http://business.localhost:3000 → Business template
- 🌐 http://portfolio.localhost:3000 → Portfolio template

**Path-Based Routing:**
- 🌐 http://localhost:3000/john → Template One
- 🌐 http://localhost:3000/jane → Template Two
- 🌐 http://localhost:3000/bob → Template Seven

## 📁 Project Structure

```
nextjs-multi-tenant-template-system/
├── app/                          # Next.js App Router
│   ├── [username]/              # Dynamic tenant route
│   │   ├── page.tsx             # Tenant home page
│   │   ├── layout.tsx           # Tenant layout
│   │   ├── loading.tsx          # Loading state
│   │   ├── error.tsx            # Error boundary
│   │   └── not-found.tsx       # 404 page
│   ├── api/                     # API routes
│   └── layout.tsx               # Root layout
├── templates/                    # Template system
│   ├── home_one/                # Template One (Portfolio)
│   ├── home_two/                # Template Two (Business)
│   └── home_seven/              # Template Seven (E-commerce)
├── lib/                          # Utilities
│   ├── tenant.ts                # Tenant identification
│   ├── template-loader.tsx      # Dynamic template loader
│   └── tenant-context.tsx       # Tenant context provider
├── middleware.ts                 # Next.js middleware (subdomain routing)
└── styles/                      # Global styles
    └── globals.css
```

## 🏗️ Architecture

### How It Works

1. **Request Arrives** → User visits `ecommerce.localhost:3000`
2. **Middleware Intercepts** → Extracts subdomain and identifies tenant
3. **URL Rewriting** → Rewrites to path-based route for App Router
4. **Tenant Identification** → Looks up tenant data and validates
5. **Template Loading** → Dynamically loads appropriate template
6. **Rendering** → Server-side renders template with tenant data

### Key Components

- **Middleware** (`middleware.ts`) - Handles subdomain detection and URL rewriting
- **Tenant Identification** (`lib/tenant.ts`) - Identifies and validates tenants
- **Template Loader** (`lib/template-loader.tsx`) - Dynamically loads templates
- **Templates** (`templates/`) - Isolated template components

See [EXPLANATION.md](./EXPLANATION.md) for detailed architecture documentation.

## 🎨 Adding New Templates

1. Create template directory:
```bash
mkdir -p templates/home_three
```

2. Create template component:
```typescript
// templates/home_three/HomeThreeTemplate.tsx
'use client';

import React from 'react';
import { Tenant } from '@/lib/tenant';
import styles from './HomeThreeTemplate.module.css';

export default function HomeThreeTemplate({ tenant }: { tenant: Tenant }) {
  return (
    <div className={styles.container}>
      <h1>Welcome to {tenant.username}</h1>
      {/* Your template content */}
    </div>
  );
}
```

3. Register in template loader:
```typescript
// lib/template-loader.tsx
import HomeThreeTemplate from '@/templates/home_three/HomeThreeTemplate';

const templateRegistry = {
  // ... existing templates
  'home_three': HomeThreeTemplate,
};
```

4. Update tenant data:
```typescript
// lib/tenant.ts
const tenants = {
  // ... existing tenants
  'newtenant': {
    id: 7,
    username: 'newtenant',
    theme: 'home_three', // Your new template
    status: 1,
    onlineStatus: 1,
  },
};
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_WEBSITE_HOST=localhost:3000
```

For production:
```env
NEXT_PUBLIC_WEBSITE_HOST=yourdomain.com
```

### Customizing Templates

Each template is completely isolated:
- Own components (`components/`)
- Own styles (CSS Modules)
- Own layout structure
- Own functionality

## 📚 Documentation

- [EXPLANATION.md](./EXPLANATION.md) - Detailed architecture and subdomain resolution
- [SETUP.md](./SETUP.md) - Complete setup instructions
- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - Common issues and solutions

## 🧪 Testing

### Test Subdomain Routing

1. Ensure `/etc/hosts` is configured
2. Visit `http://ecommerce.localhost:3000`
3. Should see E-commerce template

### Test Path-Based Routing

1. Visit `http://localhost:3000/john`
2. Should see Template One

### Test Template Switching

1. Update tenant theme in `lib/tenant.ts`
2. Refresh page
3. Should see new template

## 🚢 Production Deployment

### 1. DNS Configuration

Add wildcard DNS record:
```
*.yourdomain.com → Your Server IP
```

### 2. Environment Variables

```env
NEXT_PUBLIC_WEBSITE_HOST=yourdomain.com
```

### 3. SSL Certificate

Use wildcard SSL certificate:
```
*.yourdomain.com
```

### 4. Build & Deploy

```bash
npm run build
npm start
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Inspired by Laravel multi-tenant patterns
- Templates designed for modern web applications

## 📞 Support

- 🐛 [Report Bug](https://github.com/yourusername/nextjs-multi-tenant-template-system/issues)
- 💡 [Request Feature](https://github.com/yourusername/nextjs-multi-tenant-template-system/issues)
- 📖 [Documentation](./EXPLANATION.md)

## ⭐ Show Your Support

If this project helped you, please give it a ⭐ on GitHub!

---

**Made with ❤️ for the Next.js community**
