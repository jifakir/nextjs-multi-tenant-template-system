# Subdomain Setup Instructions

## Testing Subdomain Routing Locally

To test subdomain routing like `ecommerce.localhost:3000`, you need to configure your system to resolve these subdomains.

### Option 1: Edit /etc/hosts (Recommended for Development)

1. **On macOS/Linux:**
   ```bash
   sudo nano /etc/hosts
   ```

2. **On Windows:**
   - Open Notepad as Administrator
   - Open file: `C:\Windows\System32\drivers\etc\hosts`

3. **Add these lines:**
   ```
   127.0.0.1 ecommerce.localhost
   127.0.0.1 business.localhost
   127.0.0.1 portfolio.localhost
   127.0.0.1 john.localhost
   127.0.0.1 jane.localhost
   127.0.0.1 bob.localhost
   ```

4. **Save the file**

5. **Restart your development server:**
   ```bash
   npm run dev
   ```

6. **Test the subdomains:**
   - http://ecommerce.localhost:3000
   - http://business.localhost:3000
   - http://portfolio.localhost:3000

### Option 2: Use a Local DNS Server (Advanced)

For production-like testing, you can set up a local DNS server, but `/etc/hosts` is simpler for development.

### Option 3: Use a Tool like `localtest.me`

You can use services like `localtest.me` which automatically resolves `*.localtest.me` to `127.0.0.1`:

- http://ecommerce.localtest.me:3000
- http://business.localtest.me:3000

## How It Works

1. **Middleware detects subdomain:**
   - Extracts username from subdomain (e.g., `ecommerce` from `ecommerce.localhost:3000`)
   - Identifies tenant from username
   - Rewrites request to path-based route: `/ecommerce`

2. **App Router handles the route:**
   - `app/[username]/page.tsx` receives the request
   - Loads appropriate template based on tenant's theme

3. **Template renders:**
   - TemplateLoader dynamically loads the correct template
   - Template renders with tenant-specific data

## Testing Both Methods

### Subdomain Routing:
- ✅ `ecommerce.localhost:3000` → Template Seven
- ✅ `business.localhost:3000` → Template Two
- ✅ `portfolio.localhost:3000` → Template One

### Path-Based Routing:
- ✅ `localhost:3000/john` → Template One
- ✅ `localhost:3000/jane` → Template Two
- ✅ `localhost:3000/bob` → Template Seven

## Troubleshooting

### Subdomain not working?

1. **Check /etc/hosts file:**
   ```bash
   cat /etc/hosts | grep localhost
   ```

2. **Clear DNS cache:**
   ```bash
   # macOS
   sudo dscacheutil -flushcache
   
   # Linux
   sudo systemd-resolve --flush-caches
   
   # Windows
   ipconfig /flushdns
   ```

3. **Check browser cache:**
   - Clear browser cache or use incognito mode

4. **Verify middleware is running:**
   - Check Next.js console for middleware logs
   - Verify tenant identification is working

### Port issues?

If you're using a different port, update the subdomain URLs:
- `ecommerce.localhost:3001` (if running on port 3001)

## Production Setup

In production, you'll need to:

1. **Configure DNS:**
   - Add wildcard DNS record: `*.yourdomain.com` → Your server IP

2. **Update environment variables:**
   ```env
   NEXT_PUBLIC_WEBSITE_HOST=yourdomain.com
   ```

3. **Configure web server (Nginx/Apache):**
   - Set up reverse proxy for subdomain routing
   - Or use Next.js middleware (already configured)

4. **SSL certificates:**
   - Use Let's Encrypt with wildcard certificates
   - Or use a service like Cloudflare

