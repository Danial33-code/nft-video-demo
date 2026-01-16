# 🚀 Deployment Guide

## Quick Deploy to Vercel (5 minutes)

### Step 1: Prepare Your Code

1. **Get WalletConnect Project ID** (Required - 2 minutes)
   - Visit: https://cloud.walletconnect.com
   - Click "Sign Up" or "Log In"
   - Click "Create New Project"
   - Name it "NFT Video Platform" (or anything)
   - Copy your **Project ID**

2. **Update the Code**
   - Open `app/providers.tsx`
   - Line 13: Replace `'YOUR_PROJECT_ID'` with your actual Project ID
   
   ```typescript
   projectId: 'abc123def456...', // Your real Project ID
   ```

### Step 2: Push to GitHub

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "NFT-gated video platform demo"

# Create new repo on GitHub, then:
git remote add origin https://github.com/yourusername/nft-video-demo.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Vercel

1. **Go to Vercel**: https://vercel.com
2. Click **"Add New Project"**
3. **Import** your GitHub repository
4. Vercel will auto-detect Next.js settings ✓
5. Click **"Deploy"**
6. Wait 2-3 minutes ⏱️
7. **Done!** 🎉 You'll get a live URL like `your-project.vercel.app`

### Step 4: Share with Client

Your demo is now live! Share:
- **Live URL**: `https://your-project.vercel.app`
- **GitHub repo**: For code review
- **This README**: For documentation

---

## Alternative: Deploy to Netlify

### Quick Netlify Deploy

1. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Framework: Next.js

2. **Deploy**:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

---

## Manual Deployment (VPS/Server)

### Requirements
- Node.js 18+
- PM2 or similar process manager
- Nginx (optional, for reverse proxy)

### Steps

1. **Clone on server**:
   ```bash
   git clone your-repo-url
   cd nft-video-demo
   npm install
   ```

2. **Build**:
   ```bash
   npm run build
   ```

3. **Start with PM2**:
   ```bash
   npm install -g pm2
   pm2 start npm --name "nft-demo" -- start
   pm2 save
   pm2 startup
   ```

4. **Configure Nginx** (optional):
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

---

## Testing Your Deployment

### Basic Checks

1. ✅ **Website loads**: Open your URL
2. ✅ **Connect button appears**: Check header
3. ✅ **Wallet connects**: Try connecting MetaMask
4. ✅ **Network check**: Ensure Polygon is detected
5. ✅ **NFT verification**: Test with NFT-holding wallet
6. ✅ **Access denial**: Test with non-NFT wallet
7. ✅ **Video plays**: Verify video loads after access granted

### Performance Checks

```bash
# Lighthouse score
npm install -g lighthouse
lighthouse https://your-url.vercel.app --view

# Should aim for:
# Performance: 90+
# Accessibility: 90+
# Best Practices: 90+
# SEO: 90+
```

---

## Post-Deployment Checklist

- [ ] WalletConnect Project ID is set correctly
- [ ] Website loads without errors
- [ ] Wallet connection works (MetaMask)
- [ ] NFT verification functions properly
- [ ] Video player displays correctly
- [ ] Mobile responsive design works
- [ ] Console has no errors
- [ ] Analytics tracking set up (optional)
- [ ] Custom domain configured (optional)
- [ ] SSL certificate active (auto with Vercel)

---

## Custom Domain Setup (Optional)

### Vercel

1. Go to Project Settings
2. Click "Domains"
3. Add your domain: `demo.yoursite.com`
4. Update DNS records as instructed
5. Wait for DNS propagation (5-60 minutes)

### DNS Records Example
```
Type: CNAME
Name: demo
Value: cname.vercel-dns.com
```

---

## Environment Variables (Production)

If using custom configuration:

### Vercel Dashboard
1. Go to Project Settings
2. Click "Environment Variables"
3. Add:
   - `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
   - Other optional variables from `.env.example`

---

## Troubleshooting Deployment

### Build Fails

**Error**: "Cannot find module"
```bash
# Solution: Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Error**: TypeScript errors
```bash
# Solution: Check tsconfig.json is present
# Run type check locally first:
npm run build
```

### Runtime Errors

**Error**: "WalletConnect Project ID not found"
- Check environment variables are set
- Verify Project ID is correct
- Redeploy after updating

**Error**: "Network request failed"
- Check RPC endpoints are accessible
- Try using public RPC URLs
- Verify blockchain network is specified correctly

### Performance Issues

**Slow Load Time**
- Enable Vercel Edge Functions
- Optimize images and assets
- Add loading states for async operations

---

## Monitoring & Analytics

### Add Analytics (Optional)

1. **Vercel Analytics** (Built-in):
   ```bash
   npm install @vercel/analytics
   ```
   
   Add to `app/layout.tsx`:
   ```typescript
   import { Analytics } from '@vercel/analytics/react';
   
   export default function RootLayout({ children }) {
     return (
       <html>
         <body>
           {children}
           <Analytics />
         </body>
       </html>
     );
   }
   ```

2. **Google Analytics**:
   - Create GA4 property
   - Add tracking ID to environment variables
   - Install next-ga package

---

## Scaling Considerations

When moving to production:

1. **Caching Strategy**
   - Cache NFT ownership checks (5-minute TTL)
   - Use Redis for session management
   - CDN for static assets

2. **Rate Limiting**
   - Implement on verification endpoint
   - Use Vercel Edge Middleware
   - Consider API key system

3. **Monitoring**
   - Set up error tracking (Sentry)
   - Monitor RPC call volume
   - Track verification success rates

4. **Security Hardening**
   - Implement CSRF protection
   - Add request signing
   - Enable rate limiting
   - Use environment secrets properly

---

## Cost Estimates

### Vercel (Recommended for Demo)
- **Hobby Plan**: FREE
  - 100GB bandwidth
  - Unlimited requests
  - Perfect for demos and client presentations

- **Pro Plan**: $20/month (if needed)
  - 1TB bandwidth
  - Advanced analytics
  - Custom domains

### Infrastructure Costs (Production)
- RPC calls: Free (public endpoints) or $50-200/month (dedicated)
- CDN: $10-50/month (Cloudflare, BunnyCDN)
- Video hosting: Varies by usage
- Total estimate: $50-300/month for production

---

## Next Steps After Deployment

1. ✅ Test thoroughly with different wallets
2. ✅ Share demo link with client
3. ✅ Prepare walkthrough video/presentation
4. ✅ Document any custom changes
5. ✅ Set up monitoring if moving to production

---

**Questions?** Review the main README.md or check component code comments.

**Ready to impress your client!** 🚀
