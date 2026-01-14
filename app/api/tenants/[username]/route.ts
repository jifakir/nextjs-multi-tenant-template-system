// app/api/tenants/[username]/route.ts - API route for tenant data (App Router)

import { NextRequest, NextResponse } from 'next/server';
import { identifyTenant } from '@/lib/tenant';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;
  const host = request.headers.get('host') || '';
  
  const tenant = identifyTenant(host, `/${username}`);
  
  if (!tenant) {
    return NextResponse.json(
      { error: 'Tenant not found' },
      { status: 404 }
    );
  }
  
  return NextResponse.json(tenant);
}

