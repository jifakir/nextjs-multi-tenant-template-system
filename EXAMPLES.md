# Usage Examples

## Google Analytics Integration Examples

### Example 1: Basic Setup

```typescript
// Tenant configuration
const tenant = {
  id: 1,
  username: 'ecommerce',
  googleAnalyticsId: 'G-ECOMMERCE1',
};

// Automatically works - no additional code needed!
// Analytics load when tenant is identified
```

### Example 2: Track Custom Events

```typescript
import { trackEvent } from '@/lib/analytics-helpers';

// In a component
function SubscribeButton({ tenant }) {
  const handleClick = () => {
    // Track subscription event
    trackEvent('newsletter_subscribe', {
      source: 'homepage',
      tenant_id: tenant.id,
      tenant_username: tenant.username,
    });
    
    // Your subscription logic
  };
  
  return <button onClick={handleClick}>Subscribe</button>;
}
```

### Example 3: E-commerce Tracking

```typescript
import { trackEcommerceEvent } from '@/lib/analytics-helpers';

// Track purchase
function CheckoutComplete({ order, tenant }) {
  trackEcommerceEvent('purchase', {
    transaction_id: order.id,
    value: order.total,
    currency: 'USD',
    items: order.items.map(item => ({
      item_id: item.id,
      item_name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
    tenant_id: tenant.id,
    tenant_username: tenant.username,
  });
}
```

### Example 4: Multiple Tenants

```typescript
// Tenant 1
const tenant1 = {
  id: 1,
  username: 'tenant1',
  googleAnalyticsId: 'G-TENANT1ID',
};

// Tenant 2
const tenant2 = {
  id: 2,
  username: 'tenant2',
  googleAnalyticsId: 'G-TENANT2ID',
};

// Tenant 3 (no analytics)
const tenant3 = {
  id: 3,
  username: 'tenant3',
  // No googleAnalyticsId - no GA script loads
};

// Each tenant's analytics work independently!
```

### Example 5: Database Integration

```typescript
// Fetch tenant from database
async function getTenant(username: string) {
  const tenant = await db.tenants.findOne({ username });
  
  return {
    id: tenant.id,
    username: tenant.username,
    googleAnalyticsId: tenant.google_analytics_id, // From database
    theme: tenant.theme,
  };
}

// Use in page component
export default async function Page({ params }) {
  const { username } = await params;
  const tenant = await getTenant(username);
  
  // Analytics automatically load if tenant has GA ID
  return <TemplateLoader tenant={tenant} />;
}
```

