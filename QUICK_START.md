# 🚀 QUICK START - Get This Live in 10 Minutes

## Step 1: Get WalletConnect Project ID (2 minutes)

1. Go to: **https://cloud.walletconnect.com**
2. Sign up or log in
3. Click **"Create New Project"**
4. Name it: "NFT Video Demo"
5. **Copy your Project ID** (looks like: abc123def456...)

## Step 2: Update the Code (1 minute)

Open `app/providers.tsx` and update line 13:

```typescript
// BEFORE:
projectId: 'YOUR_PROJECT_ID',

// AFTER:
projectId: 'abc123def456...', // Your actual Project ID
```

## Step 3: Test Locally (Optional - 2 minutes)

```bash
npm install
npm run dev
```

Open: http://localhost:3000

## Step 4: Deploy to Vercel (5 minutes)

### Option A: GitHub + Vercel (Recommended)

```bash
# Initialize git
git init
git add .
git commit -m "NFT gated video platform demo"

# Create new repo on GitHub, then:
git remote add origin https://github.com/YOUR-USERNAME/nft-demo.git
git push -u origin main
```

Then:
1. Go to **vercel.com**
2. Click **"Add New Project"**
3. **Import** your GitHub repo
4. Click **"Deploy"**
5. **Done!** Get your URL

### Option B: Direct Deploy (Fastest)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd nft-video-demo
vercel --prod
```

Follow prompts, get URL instantly!

---

## ✅ Verification Checklist

After deployment:

- [ ] Website loads
- [ ] "Connect Wallet" button appears
- [ ] Can connect MetaMask
- [ ] NFT verification works
- [ ] Video player loads
- [ ] No console errors

---

## 🎯 Send to Candace

Once deployed, use the template in `RESPONSE_TEMPLATE.md`

Replace `[your-demo].vercel.app` with your actual URL.

---

## 🆘 Quick Troubleshooting

**Build fails?**
```bash
rm -rf node_modules package-lock.json .next
npm install
npm run build
```

**Wallet won't connect?**
- Make sure Project ID is correct
- Check you're on the right Vercel URL (not localhost)

**NFT check fails?**
- Normal! Most wallets won't have the demo NFT
- Shows "Access Denied" screen - this is correct behavior
- To test access granted: modify the code or use a wallet with Polygon NFTs

---

## 📞 Ready to Send?

1. ✅ Demo is live at: your-url.vercel.app
2. ✅ Copy message from RESPONSE_TEMPLATE.md
3. ✅ Replace [your-demo] with your URL
4. ✅ Send to Candace on Upwork
5. ✅ Wait for the wow reaction! 🎉

---

**You've got this!** 💪
