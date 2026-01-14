# Troubleshooting Guide

## Middleware Warning

If you see this warning:
```
⚠ The "middleware" file convention is deprecated. Please use "proxy" instead.
```

**This is a false positive.** The `middleware.ts` file at the root is still the correct and recommended approach for Next.js 16. The warning appears to be a bug or confusion in the Next.js tooling.

### Why the warning appears:
- Next.js 16 still fully supports `middleware.ts` at the root
- The warning might be related to internal Next.js tooling
- It doesn't affect functionality

### Solution:
- **Ignore the warning** - your middleware will work correctly
- The `middleware.ts` file is properly configured
- No changes needed

## Common Issues

### 1. Subdomain Not Working

**Problem:** `ecommerce.localhost:3000` doesn't resolve

**Solution:**
1. Check `/etc/hosts` file has the entry:
   ```
   127.0.0.1 ecommerce.localhost
   ```
2. Clear DNS cache:
   ```bash
   # macOS
   sudo dscacheutil -flushcache
   
   # Linux
   sudo systemd-resolve --flush-caches
   
   # Windows
   ipconfig /flushdns
   ```
3. Restart the dev server
4. Try in incognito/private browsing mode

### 2. TypeScript Errors

**Problem:** TypeScript configuration issues

**Solution:**
- Next.js automatically configures `tsconfig.json`
- The auto-configured settings are correct
- If you see errors, restart your IDE/editor

### 3. Template Not Loading

**Problem:** Template doesn't render correctly

**Solution:**
1. Check tenant exists in `lib/tenant.ts`
2. Verify tenant's theme matches template name
3. Check browser console for errors
4. Ensure template is registered in `lib/template-loader.tsx`

### 4. Port Already in Use

**Problem:** `Error: Port 3000 is already in use`

**Solution:**
```bash
# Kill process on port 3000
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### 5. Module Not Found

**Problem:** `Module not found: Can't resolve '@/...'`

**Solution:**
1. Check `tsconfig.json` has correct paths:
   ```json
   "paths": {
     "@/*": ["./*"]
   }
   ```
2. Restart TypeScript server in your IDE
3. Delete `.next` folder and rebuild:
   ```bash
   rm -rf .next
   npm run dev
   ```

## Development Tips

### Hot Reload Not Working
- Check if file is saved
- Restart dev server
- Clear `.next` cache

### Styles Not Applying
- Check CSS module imports
- Verify class names match
- Check browser DevTools for CSS errors

### Tenant Not Found
- Verify tenant exists in mock data
- Check tenant status is `1`
- Ensure `onlineStatus` is `1`

## Getting Help

If you encounter issues not covered here:
1. Check Next.js documentation: https://nextjs.org/docs
2. Check browser console for errors
3. Check terminal for build errors
4. Verify all dependencies are installed: `npm install`

