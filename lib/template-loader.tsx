// lib/template-loader.tsx - Dynamic template loader (App Router compatible)

'use client'; // Mark as Client Component since templates may use interactivity

import React from 'react';
import { Tenant } from './tenant';
import AnalyticsProvider from '@/components/analytics/AnalyticsProvider';

// Import all available templates
import HomeOneTemplate from '@/templates/home_one/HomeOneTemplate';
import HomeTwoTemplate from '@/templates/home_two/HomeTwoTemplate';
import HomeSevenTemplate from '@/templates/home_seven/HomeSevenTemplate';

// Template registry - maps theme names to components
const templateRegistry: Record<string, React.ComponentType<any>> = {
  'home_one': HomeOneTemplate,
  'home_two': HomeTwoTemplate,
  'home_seven': HomeSevenTemplate,
};

interface TemplateLoaderProps {
  tenant: Tenant;
  children?: React.ReactNode;
  pageProps?: any;
}

/**
 * Dynamic template loader component
 * Loads the appropriate template based on tenant's theme setting
 * 
 * Note: This is a Client Component because templates may use
 * React hooks and interactivity. If templates are purely static,
 * you can make this a Server Component.
 */
export default function TemplateLoader({ tenant, children, pageProps }: TemplateLoaderProps) {
  const templateName = tenant.theme || 'home_one';
  const TemplateComponent = templateRegistry[templateName];
  
  if (!TemplateComponent) {
    console.error(`Template "${templateName}" not found. Falling back to home_one`);
    const FallbackTemplate = templateRegistry['home_one'];
    return <FallbackTemplate tenant={tenant} pageProps={pageProps}>{children}</FallbackTemplate>;
  }
  
  return (
    <AnalyticsProvider tenant={tenant}>
      <TemplateComponent tenant={tenant} pageProps={pageProps}>
        {children}
      </TemplateComponent>
    </AnalyticsProvider>
  );
}

/**
 * Get available templates
 */
export function getAvailableTemplates(): string[] {
  return Object.keys(templateRegistry);
}
