// templates/home_seven/HomeSevenTemplate.tsx - Template Seven (App Router compatible)

'use client'; // Client component for interactivity

import React from 'react';
import { Tenant } from '@/lib/tenant';
import Header from './components/Header';
import Footer from './components/Footer';
import { pages } from './pages';
import styles from './HomeSevenTemplate.module.css';

interface HomeSevenTemplateProps {
  tenant: Tenant;
  pageProps?: {
    currentPage?: string;
    pagePath?: string;
    pages?: string[];
    product?: any; // Product data for product pages
  };
  children?: React.ReactNode;
}

export default function HomeSevenTemplate({ tenant, children, pageProps }: HomeSevenTemplateProps) {
  // Get current page (default to 'home')
  const currentPage = pageProps?.currentPage || 'home';
  
  // Get the appropriate page component
  const PageComponent = pages[currentPage] || pages['home'];
  
  return (
    <div className={styles.container}>
      <Header tenant={tenant} currentPage={currentPage} />
      
      <main className={styles.main}>
        {/* Render the appropriate page component */}
        {PageComponent ? (
          <PageComponent tenant={tenant} product={pageProps?.product} />
        ) : (
          <div>Page not found: {currentPage}</div>
        )}
        
        {/* Additional dynamic content from pages */}
        {children}
      </main>
      
      <Footer tenant={tenant} />
    </div>
  );
}
