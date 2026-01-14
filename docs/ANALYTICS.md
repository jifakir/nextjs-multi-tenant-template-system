# Multi-Tenant Google Analytics Implementation

## Overview

This document explains how Google Analytics is implemented in a multi-tenant system where each tenant has their own GA4 tracking ID and complete data isolation.

## Architecture

### Key Principles

1. **Tenant Isolation**: Each tenant's analytics data is completely separate
2. **Dynamic Loading**: GA script loads only when tenant has a tracking ID
3. **Automatic Tracking**: Page views and events automatically include tenant context
4. **Scalable**: Supports 100+ tenants without performance issues

## Implementation

### 1. Tenant Configuration

Each tenant has their own Google Analytics Measurement ID stored in the tenant data:

```typescript
interface Tenant {
  id: number;
  username: string;
  googleAnalyticsId?: string; // GA4 Measurement ID (e.g., 'G-XXXXXXXXXX')
  // ... other fields
}
```

### 2. Analytics Component

The `GoogleAnalytics` component dynamically loads the correct GA script based on tenant:

```typescript
<GoogleAnalytics
  measurementId={tenant.googleAnalyticsId}
  tenantId={tenant.id}
  tenantUsername={tenant.username}
/>
```

### 3. Automatic Integration

Analytics are automatically included in all templates via `AnalyticsProvider`:

```typescript
// lib/template-loader.tsx
<AnalyticsProvider tenant={tenant}>
  <TemplateComponent tenant={tenant}>
    {children}
  </TemplateComponent>
</AnalyticsProvider>
```

## Setup Instructions

### Step 1: Create GA4 Properties for Each Tenant

1. Go to [Google Analytics](https://analytics.google.com/)
2. Create a new GA4 property for each tenant
3. Get the Measurement ID (format: `G-XXXXXXXXXX`)
4. Store it in your tenant database/configuration

### Step 2: Update Tenant Data

```typescript
// lib/tenant.ts or database
const tenants = {
  'tenant1': {
    id: 1,
    username: 'tenant1',
    googleAnalyticsId: 'G-XXXXXXXXXX', // Tenant 1's GA ID
  },
  'tenant2': {
    id: 2,
    username: 'tenant2',
    googleAnalyticsId: 'G-YYYYYYYYYY', // Tenant 2's GA ID
  },
  // ... 100 more tenants
};
```

### Step 3: Verify Installation

1. Visit tenant's website: `http://tenant1.localhost:3000`
2. Open browser DevTools → Network tab
3. Look for requests to `www.googletagmanager.com`
4. Check that the correct Measurement ID is being used

## Data Isolation

### How It Works

Each tenant's GA script is loaded with their unique Measurement ID:

```javascript
gtag('config', 'G-XXXXXXXXXX', {
  tenant_id: 1,
  tenant_username: 'tenant1',
});
```

This ensures:
- ✅ Data goes to the correct GA property
- ✅ No cross-tenant data leakage
- ✅ Complete isolation between tenants

### Custom Dimensions (Optional)

For better analytics, set up custom dimensions in GA4:

1. Go to GA4 Admin → Custom Definitions → Custom Dimensions
2. Create dimensions:
   - `tenant_id` (Event-scoped)
   - `tenant_username` (Event-scoped)
3. These will automatically be included in all events

## Tracking Events

### Automatic Tracking

- **Page Views**: Automatically tracked on route changes
- **Tenant Context**: Automatically included in all events

### Manual Event Tracking

Use the analytics helpers to track custom events:

```typescript
import { trackEvent, trackEcommerceEvent, trackUserAction } from '@/lib/analytics-helpers';

// Track custom event
trackEvent('button_click', {
  button_name: 'Subscribe',
  tenant_id: tenant.id,
  tenant_username: tenant.username,
});

// Track e-commerce event
trackEcommerceEvent('purchase', {
  transaction_id: 'TXN-123',
  value: 99.99,
  currency: 'USD',
  items: [/* ... */],
  tenant_id: tenant.id,
});

// Track user action
trackUserAction('newsletter_signup', 'engagement', tenant.id, tenant.username);
```

## Performance Considerations

### For 100+ Tenants

1. **Lazy Loading**: GA script only loads when tenant has tracking ID
2. **No Overhead**: Tenants without GA don't load any scripts
3. **Efficient**: Each tenant loads only their own GA script
4. **Cached**: GA scripts are cached by browser

### Optimization Tips

1. **Conditional Loading**: Only load GA for tenants who have it configured
2. **Async Loading**: Scripts load asynchronously (afterInteractive strategy)
3. **Minimal Impact**: GA script doesn't block page rendering

## Testing

### Test Single Tenant

1. Visit tenant's subdomain: `http://tenant1.localhost:3000`
2. Open GA4 Real-Time reports
3. Verify events are appearing in the correct property

### Test Multiple Tenants

1. Open multiple tabs with different tenants
2. Verify each tenant's events go to their respective GA properties
3. Confirm no cross-contamination

### Verify Tenant Context

In GA4, check that custom dimensions include:
- `tenant_id`: Correct tenant ID
- `tenant_username`: Correct tenant username

## Troubleshooting

### GA Not Tracking

1. **Check Measurement ID**: Verify tenant has correct GA ID
2. **Check Browser Console**: Look for GA errors
3. **Check Network Tab**: Verify GA script is loading
4. **Check Ad Blockers**: Disable ad blockers for testing

### Wrong Tenant Data

1. **Verify Tenant Identification**: Check middleware is identifying tenant correctly
2. **Check Component Props**: Verify correct tenant data is passed to AnalyticsProvider
3. **Check GA Configuration**: Verify Measurement ID matches tenant

### Performance Issues

1. **Check Script Loading**: Ensure scripts load asynchronously
2. **Check Tenant Count**: Verify only active tenants load scripts
3. **Monitor Network**: Check for excessive GA requests

## Best Practices

### 1. Tenant Onboarding

When a new tenant signs up:
1. Create GA4 property for them
2. Get Measurement ID
3. Store in tenant configuration
4. Analytics automatically start working

### 2. Tenant Offboarding

When tenant cancels:
1. Remove or nullify `googleAnalyticsId`
2. Analytics automatically stop loading
3. Historical data remains in their GA property

### 3. Privacy Compliance

- ✅ Each tenant controls their own analytics
- ✅ No shared data between tenants
- ✅ GDPR compliant (each tenant manages their own data)
- ✅ CCPA compliant

### 4. Monitoring

- Monitor GA script loading errors
- Track which tenants have analytics enabled
- Monitor performance impact

## Advanced Features

### Custom Events Per Template

Different templates can track different events:

```typescript
// In e-commerce template
trackEcommerceEvent('view_product', {
  item_id: product.id,
  item_name: product.name,
  tenant_id: tenant.id,
});

// In course template
trackEvent('course_enrollment', {
  course_id: course.id,
  tenant_id: tenant.id,
});
```

### A/B Testing

Use GA4 Experiments with tenant context:

```typescript
trackEvent('experiment_view', {
  experiment_id: 'header_test',
  variant: 'variant_a',
  tenant_id: tenant.id,
});
```

## Example: 100 Tenants

### Database Structure

```sql
CREATE TABLE tenants (
  id INT PRIMARY KEY,
  username VARCHAR(255),
  google_analytics_id VARCHAR(50),
  -- ... other fields
);
```

### Loading Analytics

```typescript
// Fetch tenant from database
const tenant = await getTenantFromDatabase(username);

// Analytics automatically load if tenant has GA ID
if (tenant.googleAnalyticsId) {
  // GoogleAnalytics component handles the rest
}
```

### Result

- ✅ Each of 100 tenants has their own GA property
- ✅ Complete data isolation
- ✅ No performance impact
- ✅ Easy to manage

## FAQ

**Q: Can tenants share the same GA property?**
A: Yes, but not recommended. Each tenant should have their own property for data isolation.

**Q: What if a tenant doesn't have GA configured?**
A: No GA script loads. No performance impact.

**Q: Can I use Google Tag Manager instead?**
A: Yes, see `AnalyticsProvider` for GTM support (commented out).

**Q: How do I test locally?**
A: Use GA4 DebugView or Real-Time reports to verify events.

**Q: What about GDPR compliance?**
A: Each tenant manages their own analytics, so compliance is per tenant.

