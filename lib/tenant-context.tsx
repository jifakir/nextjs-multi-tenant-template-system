// lib/tenant-context.tsx - Tenant Context Provider for App Router

'use client';

import React, { createContext, useContext } from 'react';
import { Tenant } from './tenant';

interface TenantContextType {
  tenant: Tenant | null;
}

const TenantContext = createContext<TenantContextType>({
  tenant: null,
});

export function TenantProvider({
  children,
  tenant,
}: {
  children: React.ReactNode;
  tenant: Tenant;
}) {
  return (
    <TenantContext.Provider value={{ tenant }}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContext);
  if (!context.tenant) {
    throw new Error('useTenant must be used within TenantProvider');
  }
  return context.tenant;
}

