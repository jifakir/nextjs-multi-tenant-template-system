# Multi-Page Support for Templates

This document explains how to use the multi-page support feature in the multi-template-prototype.

## Overview

Templates now support multiple pages (home, about, cart, settings, etc.) that can be accessed via URL paths like:
- `john.localhost:3000/` or `john.localhost:3000/home` - Home page
- `john.localhost:3000/about` - About page
- `john.localhost:3000/cart` - Cart page
- `john.localhost:3000/settings` - Settings page

Or using path-based routing:
- `localhost:3000/john/` or `localhost:3000/john/home` - Home page
- `localhost:3000/john/about` - About page
- `localhost:3000/john/cart` - Cart page
- `localhost:3000/john/settings` - Settings page

## Architecture

### Route Structure

1. **`app/[username]/page.tsx`** - Handles the home page (`/username` or `/username/`)
2. **`app/[username]/[...pages]/page.tsx`** - Handles all other pages (`/username/about`, `/username/cart`, etc.)

### Template Structure

Each template now has a `pages/` directory containing page components:

```
templates/
  home_one/
    pages/
      HomePage.tsx
      AboutPage.tsx
      CartPage.tsx
      SettingsPage.tsx
      index.ts (exports all pages)
```

### How It Works

1. **Template Loader** (`lib/template-loader.tsx`):
   - Loads the appropriate template based on tenant's theme
   - Passes `pageProps` containing `currentPage`, `pagePath`, and `pages` array

2. **Template Component** (e.g., `HomeOneTemplate.tsx`):
   - Receives `pageProps` with the current page information
   - Renders the appropriate page component from the `pages/` directory
   - Uses the `pages` registry to map page names to components

3. **Header Component**:
   - Uses Next.js `Link` for navigation
   - Automatically detects subdomain vs path-based routing
   - Highlights the active page

## Adding New Pages

To add a new page to a template:

1. **Create the page component** in `templates/{template_name}/pages/`:
   ```tsx
   // templates/home_one/pages/ContactPage.tsx
   import React from 'react';
   import { Tenant } from '@/lib/tenant';
   import styles from '../HomeOneTemplate.module.css';

   interface ContactPageProps {
     tenant: Tenant;
   }

   export default function ContactPage({ tenant }: ContactPageProps) {
     return (
       <section className={styles.pageContent}>
         <div className={styles.pageContainer}>
           <h1>Contact Us</h1>
           <p>Get in touch with {tenant.username}</p>
         </div>
       </section>
     );
   }
   ```

2. **Register the page** in `templates/{template_name}/pages/index.ts`:
   ```tsx
   import ContactPage from './ContactPage';
   
   export const pages: Record<string, React.ComponentType<PageComponentProps>> = {
     'home': HomePage,
     'about': AboutPage,
     'cart': CartPage,
     'settings': SettingsPage,
     'contact': ContactPage, // Add your new page
   };
   ```

3. **Add navigation link** in the Header component:
   ```tsx
   const navItems = [
     { label: 'Home', page: 'home' },
     { label: 'About', page: 'about' },
     { label: 'Cart', page: 'cart' },
     { label: 'Settings', page: 'settings' },
     { label: 'Contact', page: 'contact' }, // Add navigation item
   ];
   ```

## Page Props

Each page component receives:
- `tenant: Tenant` - The tenant object containing username, theme, analytics config, etc.

The template receives `pageProps`:
- `currentPage: string` - The current page name (e.g., 'home', 'about')
- `pagePath: string` - The full page path (e.g., 'about', 'cart/summary')
- `pages: string[]` - Array of path segments

## URL Generation

The Header component includes a helper function `getTenantUrl()` that automatically:
- Detects if the current request is subdomain-based or path-based
- Generates the correct URL format
- Works with both `username.localhost:3000/page` and `localhost:3000/username/page`

## Example Usage

### Accessing Pages

**Subdomain routing:**
- `http://john.localhost:3000/` → Home page
- `http://john.localhost:3000/about` → About page
- `http://john.localhost:3000/cart` → Cart page

**Path-based routing:**
- `http://localhost:3000/john/` → Home page
- `http://localhost:3000/john/about` → About page
- `http://localhost:3000/john/cart` → Cart page

### Creating Custom Pages

You can create any page name you want. For example:
- `/products` → Products page
- `/blog` → Blog page
- `/services` → Services page

Just create the component and register it in the `pages/index.ts` file.

## Notes

- The home page can be accessed via `/`, `/home`, or `/index`
- Page names are case-sensitive
- If a page doesn't exist, it will fall back to the home page
- Each template can have its own set of pages
- Pages are template-specific, so different templates can have different page structures


